"""Authentication helpers: password hashing, JWT tokens, role-based access."""

from datetime import datetime, timedelta, timezone
from typing import Optional

from jose import JWTError, jwt
from passlib.context import CryptContext
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session

from database import SessionLocal, engine
import models
import schemas

# ---------------------------------------------------------------------------
# Password hashing
# ---------------------------------------------------------------------------
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# ---------------------------------------------------------------------------
# JWT settings
# ---------------------------------------------------------------------------
SECRET_KEY = "cpcs-digital-monitoring-platform-change-me-in-production"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24 * 7  # 7 days

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")


def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + (expires_delta or timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES))
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)


def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)


def get_password_hash(password: str) -> str:
    return pwd_context.hash(password)


# ---------------------------------------------------------------------------
# DB dependency
# ---------------------------------------------------------------------------
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# ---------------------------------------------------------------------------
# Current user resolution
# ---------------------------------------------------------------------------
def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)) -> models.User:
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        username: str = payload.get("sub")
        if username is None:
            raise credentials_exception
        token_data = schemas.TokenData(username=username)
    except JWTError:
        raise credentials_exception

    user = db.query(models.User).filter(models.User.username == token_data.username).first()
    if user is None:
        raise credentials_exception
    return user


def require_role(*allowed_roles: str):
    """Dependency factory: ensure current user has one of the allowed roles."""

    def role_checker(current_user: models.User = Depends(get_current_user)) -> models.User:
        if current_user.role not in allowed_roles:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="You do not have permission to perform this action.",
            )
        return current_user

    return role_checker


# ---------------------------------------------------------------------------
# Seed default users on first run
# ---------------------------------------------------------------------------
def seed_default_users():
    """Create default accounts if the users table is empty."""
    db = SessionLocal()
    try:
        if db.query(models.User).count() > 0:
            return
        defaults = [
            ("admin", "admin@cpcs-ye.org", "Admin123!", "System Administrator", "admin"),
            ("data_entry", "entry@cpcs-ye.org", "Entry123!", "Data Entry Officer", "data_entry"),
            ("reviewer", "review@cpcs-ye.org", "Review123!", "Reviewer / Verifier", "reviewer"),
            ("viewer", "view@cpcs-ye.org", "View123!", "Public Viewer", "viewer"),
        ]
        for username, email, password, full_name, role in defaults:
            db.add(
                models.User(
                    username=username,
                    email=email,
                    password_hash=get_password_hash(password),
                    full_name=full_name,
                    role=role,
                )
            )
        db.commit()
        print("[platform] Default users seeded: admin / data_entry / reviewer / viewer")
    finally:
        db.close()
