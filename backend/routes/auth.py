"""POST /api/login-username: log in with a username instead of an email.

Supabase only signs in by email. This endpoint finds the email that belongs
to the username and signs in with it here on the server, then returns just
the session tokens. It never sends the email back, so nobody can use it to
collect learners' email addresses.

Needs SUPABASE_SECRET_KEY in backend/.env (Supabase dashboard -> Project
Settings -> API Keys -> secret key). Never put that key in the frontend.
"""
import os
import re
from pathlib import Path

import httpx
from dotenv import load_dotenv
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

load_dotenv(Path(__file__).parent.parent / ".env")

SUPABASE_URL = os.getenv("SUPABASE_URL", "").rstrip("/")
PUBLISHABLE_KEY = os.getenv("SUPABASE_KEY")
SECRET_KEY = os.getenv("SUPABASE_SECRET_KEY")

# Same rule as profiles.username in backend/supabase/schema.sql.
USERNAME_RE = re.compile(r"^[A-Za-z0-9_.]{3,30}$")

router = APIRouter()


class UsernameLogin(BaseModel):
    username: str
    password: str


def _fail(status: int, code: str):
    # Same "wrong username or password" answer whether the username exists or
    # not, so the endpoint doesn't reveal which part was wrong.
    raise HTTPException(status_code=status, detail={"code": code})


def _email_for_username(client: httpx.Client, username: str):
    admin = {"apikey": SECRET_KEY}
    # ilike = ignore capitals (usernames are unique regardless of case).
    # "_" is a wildcard in ilike, so escape it.
    pattern = username.replace("_", r"\_")
    res = client.get(
        f"{SUPABASE_URL}/rest/v1/profiles",
        params={"select": "id", "username": f"ilike.{pattern}", "limit": "1"},
        headers=admin,
    )
    res.raise_for_status()
    rows = res.json()
    if not rows:
        return None

    res = client.get(f"{SUPABASE_URL}/auth/v1/admin/users/{rows[0]['id']}", headers=admin)
    res.raise_for_status()
    return res.json().get("email")


@router.post("/login-username")
def login_with_username(body: UsernameLogin):
    if not SECRET_KEY:
        _fail(503, "username_login_unavailable")

    username = body.username.strip()
    if not USERNAME_RE.match(username) or not body.password:
        _fail(401, "invalid_credentials")

    with httpx.Client(timeout=10) as client:
        try:
            email = _email_for_username(client, username)
        except httpx.HTTPError as err:
            print(f"login-username: lookup failed: {err!r}")
            _fail(502, "lookup_failed")
        if not email:
            _fail(401, "invalid_credentials")

        res = client.post(
            f"{SUPABASE_URL}/auth/v1/token",
            params={"grant_type": "password"},
            headers={"apikey": PUBLISHABLE_KEY},
            json={"email": email, "password": body.password},
        )

    if res.status_code == 200:
        session = res.json()
        return {"access_token": session["access_token"], "refresh_token": session["refresh_token"]}

    error = res.json() if res.headers.get("content-type", "").startswith("application/json") else {}
    code = error.get("error_code") or error.get("code") or ""
    if res.status_code == 429 or str(code).startswith("over_"):
        _fail(429, "too_many_requests")
    if code == "email_not_confirmed":
        _fail(401, "email_not_confirmed")
    if res.status_code in (400, 401):
        _fail(401, "invalid_credentials")
    print(f"login-username: Supabase answered {res.status_code}: {error}")
    _fail(502, "auth_failed")
