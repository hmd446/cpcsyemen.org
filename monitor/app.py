"""CPCS Digital Monitoring Platform — FastAPI application.

A bilingual (Arabic/English), role-based web platform for monitoring,
documenting and mapping digital violence against women in Yemen.
Built as a prototype to support a proposal to CPCS.
"""

import os
from datetime import datetime
from typing import Optional

from fastapi import FastAPI, Request, Depends, HTTPException, status as http_status, Form, Query
from fastapi.responses import HTMLResponse, RedirectResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from sqlalchemy.orm import Session
from sqlalchemy import func, or_

import models
import schemas
import auth
from database import SessionLocal, engine
import database

# ---------------------------------------------------------------------------
# App & template / static setup
# ---------------------------------------------------------------------------
app = FastAPI(title="CPCS Digital Monitoring Platform", version="1.0.0")

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
app.mount("/static", StaticFiles(directory=os.path.join(BASE_DIR, "static")), name="static")
templates = Jinja2Templates(directory=os.path.join(BASE_DIR, "templates"))


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# ---------------------------------------------------------------------------
# Startup: create tables + seed default users
# ---------------------------------------------------------------------------
@app.on_event("startup")
def startup():
    models.Base.metadata.create_all(bind=engine)
    auth.seed_default_users()


# ---------------------------------------------------------------------------
# Helpers: current user from cookie (for page routes)
# ---------------------------------------------------------------------------
def get_current_user_optional(request: Request, db: Session = Depends(get_db)):
    token = request.cookies.get("access_token")
    if not token:
        return None
    try:
        from jose import jwt
        payload = jwt.decode(token, auth.SECRET_KEY, algorithms=[auth.ALGORITHM])
        username = payload.get("sub")
    except Exception:
        return None
    if not username:
        return None
    return db.query(models.User).filter(models.User.username == username).first()


def require_user(request: Request, db: Session = Depends(get_db)) -> models.User:
    user = get_current_user_optional(request, db)
    if not user or not user.is_active:
        raise HTTPException(status_code=http_status.HTTP_401_UNAUTHORIZED, detail="Not authenticated")
    return user


def require_roles(*roles: str):
    def checker(user: models.User = Depends(require_user)):
        if user.role not in roles:
            raise HTTPException(status_code=http_status.HTTP_403_FORBIDDEN, detail="Forbidden")
        return user
    return checker


# ---------------------------------------------------------------------------
# Context helper for templates (bilingual labels)
# ---------------------------------------------------------------------------
ROLE_LABELS = {
    "admin": ("المسؤول عن النظام", "System Administrator"),
    "data_entry": ("مدخل البيانات", "Data Entry"),
    "reviewer": ("المراجع / المدقق", "Reviewer"),
    "viewer": ("المشاهد (زائر)", "Viewer"),
}

STATUS_LABELS = {
    "pending": ("قيد الانتظار", "Pending"),
    "reviewed": ("تحت المراجعة", "Reviewed"),
    "verified": ("موثق", "Verified"),
    "resolved": ("مغلق", "Resolved"),
    "archived":("مؤرشف", "Archived"),
}

VIOLENCE_TYPES = [
    ("hate_speech", "خطاب الكراهية", "Hate speech"),
    ("harassment", "التحرش / المطاردة", "Harassment / stalking"),
    ("doxxing", "نشر بيانات شخصية (دوكسينغ)", "Doxxing"),
    ("threats", "التهديد والابتزاز", "Threats / extortion"),
    ("defamation", "التشهير والافتراء", "Defamation / slander"),
    ("incitement", "التحريض على العنف", "Incitement to violence"),
    ("non_consensual_images", "نشر صور/فيديو بدون consent", "Non-consensual image/video sharing"),
    ("impersonation", "انتحال الشخصية", "Impersonation"),
    ("other", "أخرى", "Other"),
]

SOURCE_PLATFORMS = [
    ("facebook", "فيسبوك", "Facebook"),
    ("twitter_x", "إكس (تويتر سابقًا)", "X (formerly Twitter)"),
    ("instagram", "إنستغرام", "Instagram"),
    ("tiktok", "تيك توك", "TikTok"),
    ("whatsapp", "واتساب", "WhatsApp"),
    ("telegram", "تليجرام", "Telegram"),
    ("local_media", "وسائل إعلام محلية", "Local media"),
    ("website", "موقع إلكتروني", "Website"),
    ("other", "أخرى", "Other"),
]

GOVERNORATES = [
    ("taiz", "تعز", "Taiz"),
    ("aden", "عدن", "Aden"),
    ("sanaa", "صنعاء", "Sana'a"),
    ("hodeidah", "الحديدة", "Hodeidah"),
    ("hadramout", "حضرموت", "Hadramout"),
    ("iyy", "إب", "Ibb"),
    ("dhamar", "ذمار", "Dhamar"),
    ("hajjah", "حجة", "Hajjah"),
    ("amarah", "عمران", "'Amran"),
    ("other", "أخرى / غير محددة", "Other / unspecified"),
]


def template_context(request: Request, extra: dict = None, user: models.User = None) -> dict:
    ctx = {"request": request}
    if user is None:
        user = get_current_user_optional(request, SessionLocal())
    ctx["user"] = user
    if extra:
        ctx.update(extra)
    return ctx


# ---------------------------------------------------------------------------
# Pages: public landing
# ---------------------------------------------------------------------------
@app.get("/", response_class=HTMLResponse)
def landing(request: Request):
    user = get_current_user_optional(request, SessionLocal())
    return templates.TemplateResponse(request, "index.html", template_context(request, {"user": user}))


# ---------------------------------------------------------------------------
# Auth pages
# ---------------------------------------------------------------------------
@app.get("/auth/login", response_class=HTMLResponse)
def login_page(request: Request):
    user = get_current_user_optional(request, SessionLocal())
    if user:
        return RedirectResponse(url="/dashboard", status_code=http_status.HTTP_302_FOUND)
    return templates.TemplateResponse(request, "login.html", template_context(request, {}))


@app.post("/auth/login")
def login_submit(
    request: Request,
    username: str = Form(...),
    password: str = Form(...),
    db: Session = Depends(get_db),
):
    user = db.query(models.User).filter(models.User.username == username).first()
    if not user or not auth.verify_password(password, user.password_hash):
        return templates.TemplateResponse(request,
            "login.html",
            template_context(request, {"error": "اسم المستخدم أو كلمة المرور غير صحيحة."}),
            status_code=http_status.HTTP_400_BAD_REQUEST,
        )
    if not user.is_active:
        return templates.TemplateResponse(request,
            "login.html",
            template_context(request, {"error": "الحبكة معطلة. راجع responsável النظام."}),
            status_code=http_status.HTTP_400_BAD_REQUEST,
        )
    token = auth.create_access_token(data={"sub": user.username})
    response = RedirectResponse(url="/dashboard", status_code=http_status.HTTP_302_FOUND)
    response.set_cookie(
        key="access_token",
        value=token,
        httponly=True,
        max_age=60 * 60 * 24 * 7,
        path="/",
    )
    # audit log
    db.add(models.AuditLog(user_id=user.id, action="login", table_name="users", record_id=user.id, details="User logged in"))
    db.commit()
    return response


@app.get("/auth/logout")
def logout(request: Request, db: Session = Depends(get_db)):
    user = get_current_user_optional(request, SessionLocal())
    if user:
        db.add(models.AuditLog(user_id=user.id, action="logout", table_name="users", record_id=user.id, details="User logged out"))
        db.commit()
    response = RedirectResponse(url="/", status_code=http_status.HTTP_302_FOUND)
    response.delete_cookie("access_token", path="/")
    return response


# ---------------------------------------------------------------------------
# Dashboard
# ---------------------------------------------------------------------------
@app.get("/dashboard", response_class=HTMLResponse)
def dashboard(request: Request, db: Session = Depends(get_db), user: models.User = Depends(require_user)):
    total = db.query(func.count(models.Incident.id)).scalar() or 0
    pending = db.query(func.count(models.Incident.id)).filter(models.Incident.status == "pending").scalar() or 0
    reviewed = db.query(func.count(models.Incident.id)).filter(models.Incident.status == "reviewed").scalar() or 0
    verified = db.query(func.count(models.Incident.id)).filter(models.Incident.status == "verified").scalar() or 0
    resolved = db.query(func.count(models.Incident.id)).filter(models.Incident.status == "resolved").scalar() or 0

    by_type_rows = db.query(models.Incident.violence_type, func.count(models.Incident.id)).group_by(models.Incident.violence_type).all()
    by_type = {r[0] or "غير محدد": r[1] for r in by_type_rows}

    by_platform_rows = db.query(models.Incident.source_platform, func.count(models.Incident.id)).group_by(models.Incident.source_platform).all()
    by_platform = {r[0] or "غير محدد": r[1] for r in by_platform_rows}

    recent = db.query(models.Incident).order_by(models.Incident.reported_date.desc()).limit(10).all()

    return templates.TemplateResponse(request,
        "dashboard.html",
        template_context(
            request,
            {
                "stats": {
                    "total": total, "pending": pending, "reviewed": reviewed,
                    "verified": verified, "resolved": resolved,
                },
                "by_type": by_type,
                "by_platform": by_platform,
                "recent": recent,
            },
            user=user,
        ),
    )


# ---------------------------------------------------------------------------
# Incidents list (with search / filter)
# ---------------------------------------------------------------------------
@app.get("/incidents", response_class=HTMLResponse)
def incidents_list(
    request: Request,
    db: Session = Depends(get_db),
    user: models.User = Depends(require_user),
    q: Optional[str] = Query(None),
    status_filter: Optional[str] = Query(None, alias="status"),
    vtype: Optional[str] = Query(None, alias="type"),
    governorate: Optional[str] = Query(None, alias="gov"),
    page: int = Query(1, ge=1),
    per_page: int = Query(20, ge=1, le=100),
):
    query = db.query(models.Incident)
    if q:
        like = f"%{q}%"
        query = query.filter(or_(models.Incident.title.ilike(like), models.Incident.description.ilike(like), models.Incident.case_number.ilike(like)))
    if status_filter:
        query = query.filter(models.Incident.status == status_filter)
    if vtype:
        query = query.filter(models.Incident.violence_type == vtype)
    if governorate:
        query = query.filter(models.Incident.location_governorate == governorate)

    total = query.count()
    incidents = query.order_by(models.Incident.reported_date.desc()).offset((page - 1) * per_page).limit(per_page).all()

    return templates.TemplateResponse(request,
        "incidents.html",
        template_context(
            request,
            {
                "incidents": incidents,
                "total": total,
                "page": page,
                "per_page": per_page,
                "pages": max(1, -(-total // per_page)) if total else 1,
                "filters": {"q": q or "", "status": status_filter or "", "type": vtype or "", "gov": governorate or ""},
                "statuses": STATUS_LABELS,
                "violence_types": VIOLENCE_TYPES,
                "governorates": GOVERNORATES,
            },
            user=user,
        ),
    )


# ---------------------------------------------------------------------------
# New incident form
# ---------------------------------------------------------------------------
@app.get("/incidents/new", response_class=HTMLResponse)
def incident_new(request: Request, user: models.User = Depends(require_roles("admin", "data_entry"))):
    return templates.TemplateResponse(request,
        "incident_form.html",
        template_context(
            request,
            {
                "incident": None,
                "violence_types": VIOLENCE_TYPES,
                "source_platforms": SOURCE_PLATFORMS,
                "governorates": GOVERNORATES,
                "statuses": STATUS_LABELS,
                "mode": "create",
            },
            user=user,
        ),
    )


@app.post("/incidents/new")
def incident_create(
    request: Request,
    db: Session = Depends(get_db),
    user: models.User = Depends(require_roles("admin", "data_entry")),
    title: str = Form(...),
    description: str = Form(""),
    violence_type: str = Form(""),
    source_platform: str = Form(""),
    keywords: str = Form(""),
    severity: str = Form(""),
    location_governorate: str = Form(""),
    location_city: str = Form(""),
    latitude: str = Form(""),
    longitude: str = Form(""),
    incident_date: str = Form(""),
    status: str = Form("pending"),
    is_duplicate: str = Form("off"),
    is_incomplete: str = Form("off"),
    anonymized: str = Form("on"),
    reporter_name: str = Form(""),
    reporter_contact: str = Form(""),
    attachments: str = Form(""),
    notes: str = Form(""),
):
    # case number: INC-YYYYMMDD-####
    from datetime import datetime
    today = datetime.utcnow().strftime("%Y%m%d")
    last = db.query(models.Incident).filter(models.Incident.case_number.like(f"INC-{today}-%")).order_by(models.Incident.case_number.desc()).first()
    seq = 1
    if last and last.case_number:
        try:
            seq = int(last.case_number.split("-")[-1]) + 1
        except Exception:
            seq = 1
    case_number = f"INC-{today}-{seq:04d}"

    lat = float(latitude) if latitude else None
    lon = float(longitude) if longitude else None
    inc_date = datetime.fromisoformat(incident_date) if incident_date else None

    kws = [k.strip() for k in keywords.split(",") if k.strip()] if keywords else []
    atts = [a.strip() for a in attachments.split(",") if a.strip()] if attachments else []

    incident = models.Incident(
        case_number=case_number,
        title=title,
        description=description or None,
        violence_type=violence_type or None,
        source_platform=source_platform or None,
        keywords=kws,
        severity=severity or None,
        location_governorate=location_governorate or None,
        location_city=location_city or None,
        latitude=lat,
        longitude=lon,
        incident_date=inc_date,
        status=status,
        is_duplicate=(is_duplicate == "on"),
        is_incomplete=(is_incomplete == "on"),
        anonymized=(anonymized == "on"),
        reporter_name=reporter_name or None,
        reporter_contact=reporter_contact or None,
        attachments=atts,
        notes=notes or None,
        created_by_id=user.id,
        updated_by_id=user.id,
    )
    db.add(incident)
    db.commit()
    db.refresh(incident)
    db.add(models.AuditLog(user_id=user.id, action="create", table_name="incidents", record_id=incident.id, details=f"Created incident {case_number}"))
    db.commit()
    return RedirectResponse(url=f"/incidents/{incident.id}", status_code=http_status.HTTP_302_FOUND)


# ---------------------------------------------------------------------------
# Incident detail
# ---------------------------------------------------------------------------
@app.get("/incidents/{incident_id}", response_class=HTMLResponse)
def incident_detail(request: Request, incident_id: int, db: Session = Depends(get_db), user: models.User = Depends(require_user)):
    incident = db.query(models.Incident).filter(models.Incident.id == incident_id).first()
    if not incident:
        raise HTTPException(status_code=404, detail="Incident not found")
    return templates.TemplateResponse(request,
        "incident_detail.html",
        template_context(
            request,
            {"incident": incident, "statuses": STATUS_LABELS, "violence_types": VIOLENCE_TYPES},
            user=user,
        ),
    )


# ---------------------------------------------------------------------------
# Edit incident
# ---------------------------------------------------------------------------
@app.post("/incidents/{incident_id}/edit")
def incident_edit(
    incident_id: int,
    request: Request,
    db: Session = Depends(get_db),
    user: models.User = Depends(require_roles("admin", "data_entry")),
    title: str = Form(...),
    description: str = Form(""),
    violence_type: str = Form(""),
    source_platform: str = Form(""),
    keywords: str = Form(""),
    severity: str = Form(""),
    location_governorate: str = Form(""),
    location_city: str = Form(""),
    latitude: str = Form(""),
    longitude: str = Form(""),
    incident_date: str = Form(""),
    status: str = Form("pending"),
    is_duplicate: str = Form("off"),
    is_incomplete: str = Form("off"),
    anonymized: str = Form("on"),
    reporter_name: str = Form(""),
    reporter_contact: str = Form(""),
    attachments: str = Form(""),
    notes: str = Form(""),
):
    incident = db.query(models.Incident).filter(models.Incident.id == incident_id).first()
    if not incident:
        raise HTTPException(status_code=404, detail="Incident not found")
    # data_entry can only edit pending/reviewed unless admin
    if user.role == "data_entry" and incident.status not in ("pending", "reviewed"):
        raise HTTPException(status_code=403, detail="Cannot edit a verified/resolved incident")

    lat = float(latitude) if latitude else None
    lon = float(longitude) if longitude else None
    inc_date = datetime.fromisoformat(incident_date) if incident_date else None
    from datetime import datetime

    incident.title = title
    incident.description = description or None
    incident.violence_type = violence_type or None
    incident.source_platform = source_platform or None
    incident.keywords = [k.strip() for k in keywords.split(",") if k.strip()] if keywords else []
    incident.severity = severity or None
    incident.location_governorate = location_governorate or None
    incident.location_city = location_city or None
    incident.latitude = lat
    incident.longitude = lon
    incident.incident_date = inc_date
    incident.status = status
    incident.is_duplicate = (is_duplicate == "on")
    incident.is_incomplete = (is_incomplete == "on")
    incident.anonymized = (anonymized == "on")
    incident.reporter_name = reporter_name or None
    incident.reporter_contact = reporter_contact or None
    incident.attachments = [a.strip() for a in attachments.split(",") if a.strip()] if attachments else []
    incident.notes = notes or None
    incident.updated_by_id = user.id

    db.commit()
    db.add(models.AuditLog(user_id=user.id, action="update", table_name="incidents", record_id=incident.id, details=f"Updated incident {incident.case_number}"))
    db.commit()
    return RedirectResponse(url=f"/incidents/{incident.id}", status_code=http_status.HTTP_302_FOUND)


@app.post("/incidents/{incident_id}/delete")
def incident_delete(incident_id: int, request: Request, db: Session = Depends(get_db), user: models.User = Depends(require_roles("admin"))):
    incident = db.query(models.Incident).filter(models.Incident.id == incident_id).first()
    if not incident:
        raise HTTPException(status_code=404, detail="Incident not found")
    cn = incident.case_number
    db.add(models.AuditLog(user_id=user.id, action="delete", table_name="incidents", record_id=incident.id, details=f"Deleted incident {cn}"))
    db.delete(incident)
    db.commit()
    return RedirectResponse(url="/incidents", status_code=http_status.HTTP_302_FOUND)


# ---------------------------------------------------------------------------
# Map page + geoJSON API
# ---------------------------------------------------------------------------
@app.get("/map", response_class=HTMLResponse)
def map_page(request: Request, db: Session = Depends(get_db), user: models.User = Depends(require_user)):
    return templates.TemplateResponse(request,
        "map.html",
        template_context(
            request,
            {"governorates": GOVERNORATES, "violence_types": VIOLENCE_TYPES, "statuses": STATUS_LABELS},
            user=user,
        ),
    )


@app.get("/api/incidents/geojson")
def incidents_geojson(
    db: Session = Depends(get_db),
    user: models.User = Depends(require_user),
    status_filter: Optional[str] = Query(None, alias="status"),
    vtype: Optional[str] = Query(None, alias="type"),
):
    query = db.query(models.Incident).filter(models.Incident.latitude.isnot(None), models.Incident.longitude.isnot(None))
    if status_filter:
        query = query.filter(models.Incident.status == status_filter)
    if vtype:
        query = query.filter(models.Incident.violence_type == vtype)
    incidents = query.all()

    features = []
    for inc in incidents:
        creator = inc.creator
        features.append(
            {
                "type": "Feature",
                "properties": {
                    "id": inc.id,
                    "case_number": inc.case_number,
                    "title": inc.title,
                    "violence_type": inc.violence_type,
                    "source_platform": inc.source_platform,
                    "status": inc.status,
                    "severity": inc.severity,
                    "governorate": inc.location_governorate,
                    "city": inc.location_city,
                    "incident_date": inc.incident_date.isoformat() if inc.incident_date else None,
                    "reported_date": inc.reported_date.isoformat() if inc.reported_date else None,
                    "anonymized": inc.anonymized,
                    "reporter_name": inc.reporter_name if (user.role in ("admin", "reviewer")) else None,
                },
                "geometry": {"type": "Point", "coordinates": [inc.longitude, inc.latitude]},
            }
        )
    return {"type": "FeatureCollection", "features": features}


# ---------------------------------------------------------------------------
# Dashboard stats API (for charts)
# ---------------------------------------------------------------------------
@app.get("/api/stats")
def api_stats(db: Session = Depends(get_db), user: models.User = Depends(require_user)):
    total = db.query(func.count(models.Incident.id)).scalar() or 0
    by_type = {r[0] or "غير محدد": r[1] for r in db.query(models.Incident.violence_type, func.count(models.Incident.id)).group_by(models.Incident.violence_type).all()}
    by_platform = {r[0] or "غير محدد": r[1] for r in db.query(models.Incident.source_platform, func.count(models.Incident.id)).group_by(models.Incident.source_platform).all()}
    by_status = {r[0]: r[1] for r in db.query(models.Incident.status, func.count(models.Incident.id)).group_by(models.Incident.status).all()}
    return {"total": total, "by_type": by_type, "by_platform": by_platform, "by_status": by_status}


# ---------------------------------------------------------------------------
# Users management (admin only)
# ---------------------------------------------------------------------------
@app.get("/users", response_class=HTMLResponse)
def users_list(request: Request, db: Session = Depends(get_db), user: models.User = Depends(require_roles("admin"))):
    users = db.query(models.User).order_by(models.User.role, models.User.username).all()
    return templates.TemplateResponse(request,
        "users.html",
        template_context(request, {"users": users, "role_labels": ROLE_LABELS}, user=user),
    )


@app.post("/users/new")
def users_create(
    request: Request,
    db: Session = Depends(get_db),
    user: models.User = Depends(require_roles("admin")),
    username: str = Form(...),
    email: str = Form(""),
    password: str = Form(...),
    full_name: str = Form(...),
    role: str = Form("viewer"),
):
    if db.query(models.User).filter(models.User.username == username).first():
        return JSONResponse({"error": "اسم المستخدم مستخدم بالفعل"}, status_code=400)
    new_user = models.User(
        username=username,
        email=email or None,
        password_hash=auth.get_password_hash(password),
        full_name=full_name,
        role=role,
    )
    db.add(new_user)
    db.commit()
    return RedirectResponse(url="/users", status_code=http_status.HTTP_302_FOUND)


# ---------------------------------------------------------------------------
# Settings / privacy policy page
# ---------------------------------------------------------------------------
@app.get("/settings", response_class=HTMLResponse)
def settings_page(request: Request, db: Session = Depends(get_db), user: models.User = Depends(require_user)):
    settings = {s.key: s.value for s in db.query(models.Setting).all()}
    return templates.TemplateResponse(request,
        "settings.html",
        template_context(request, {"settings": settings}, user=user),
    )


@app.post("/settings")
def settings_save(
    request: Request,
    db: Session = Depends(get_db),
    user: models.User = Depends(require_roles("admin")),
    privacy_policy: str = Form(""),
    data_retention: str = Form(""),
):
    db.query(models.Setting).filter(models.Setting.key == "privacy_policy").delete()
    db.add(models.Setting(key="privacy_policy", value=privacy_policy))
    db.query(models.Setting).filter(models.Setting.key == "data_retention").delete()
    db.add(models.Setting(key="data_retention", value=data_retention))
    db.commit()
    return RedirectResponse(url="/settings", status_code=http_status.HTTP_302_FOUND)


# ---------------------------------------------------------------------------
# JSON auth login (for API clients)
# ---------------------------------------------------------------------------
@app.post("/auth/api/login")
def api_login(data: schemas.UserLogin, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.username == data.username).first()
    if not user or not auth.verify_password(data.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    if not user.is_active:
        raise HTTPException(status_code=401, detail="Account disabled")
    token = auth.create_access_token(data={"sub": user.username})
    return {"access_token": token, "token_type": "bearer", "user": {"id": user.id, "username": user.username, "role": user.role}}
