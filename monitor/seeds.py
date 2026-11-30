"""Seed sample/demo data into the platform database.

Run:  python platform/seeds.py   (from the repo root, with .venv activated)
"""

from datetime import datetime, timedelta
import sys
import os

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from database import SessionLocal, engine
import models

SAMPLES = [
    {
        "case_number": "INC-20261201-0001",
        "title": "حملة تشهير ممنهجة على فيسبوك تستهدف ناشطة حقوقية",
        "description": "تعرضت ناشطة في المجال العام لحملة تشهير وتشويه سمعة عبر حسابات مجهولة على فيسبوك تضمنت نشر صور شخصية دون موافقتها.",
        "violence_type": "defamation",
        "source_platform": "facebook",
        "keywords": ["تشهير", "فيسبوك", "ناشطة", "تعز"],
        "severity": "high",
        "location_governorate": "taiz",
        "location_city": "تعز",
        "latitude": 13.5779,
        "longitude": 44.0209,
        "incident_date": datetime(2026, 11, 28, 14, 30),
        "status": "verified",
        "is_duplicate": False,
        "is_incomplete": False,
        "anonymized": True,
        "reporter_name": "مبلغ سري",
        "reporter_contact": "مخفي",
        "attachments": ["لقطات شاشة من فيسبوك"],
        "notes": "تم التحقق من الحملة وتوثيقها.",
    },
    {
        "case_number": "INC-20261202-0002",
        "title": "تهديدات مباشرة عبر إكس تستهدف صحفية",
        "description": "تلقت صحفية تهديدات مباشرة بالقتل عبر رسائل خاصة على منصة إكس بعد نشرها تحقيقًا عن العنف الرقمي.",
        "violence_type": "threats",
        "source_platform": "twitter_x",
        "keywords": ["تهديد", "إكس", "صحفية", "عدن"],
        "severity": "critical",
        "location_governorate": "aden",
        "location_city": "عدن",
        "latitude": 12.7797,
        "longitude": 45.0267,
        "incident_date": datetime(2026, 11, 30, 9, 15),
        "status": "reviewed",
        "is_duplicate": False,
        "is_incomplete": False,
        "anonymized": True,
        "reporter_name": None,
        "reporter_contact": None,
        "attachments": [],
        "notes": "أُبلغت الجهات المختصة وفق protocole الحماية.",
    },
    {
        "case_number": "INC-20261205-0003",
        "title": "نشر صور شخصية دون consent عبر واتساب",
        "description": "تداولت مجموعات واتساب صورًا شخصية لفتاة من محافظة إب دون موافقتها، ما تسبب في أضرار نفسية ومعنوية.",
        "violence_type": "non_consensual_images",
        "source_platform": "whatsapp",
        "keywords": ["صور", "واتساب", "بدون consent", "إب"],
        "severity": "critical",
        "location_governorate": "iyy",
        "location_city": "إب",
        "latitude": 13.9668,
        "longitude": 44.1861,
        "incident_date": datetime(2026, 12, 2, 16, 0),
        "status": "pending",
        "is_duplicate": False,
        "is_incomplete": True,
        "anonymized": True,
        "reporter_name": "أ.س",
        "reporter_contact": "مخفي",
        "attachments": [],
        "notes": "تُRequire مزيد من الأدلة قبل اتخاذ الإجراء.",
    },
    {
        "case_number": "INC-20261208-0004",
        "title": "خطاب كراهية موجه ضد قيادة نسوية فيmedia محلية",
        "description": "نشر موقع محلي материалًا.includes خطاب كراهية وتحريض ضد قيادية نسوية في محافظة تعز.",
        "violence_type": "hate_speech",
        "source_platform": "local_media",
        "keywords": ["خطاب كراهية", "إعلام محلي", "قيادية", "تعز"],
        "severity": "high",
        "location_governorate": "taiz",
        "location_city": "المخا",
        "latitude": 13.3381,
        "longitude": 43.2239,
        "incident_date": datetime(2026, 12, 5, 11, 45),
        "status": "pending",
        "is_duplicate": False,
        "is_incomplete": False,
        "anonymized": True,
        "reporter_name": None,
        "reporter_contact": None,
        "attachments": ["رابط الخبر"],
        "notes": "under review by the legal team.",
    },
    {
        "case_number": "INC-20261210-0005",
        "title": "ابتزاز إلكتروني تستهدف طالبة جامعية",
        "description": "تعرضت طالبة جامعية للابتزاز عبر تليجرام بعد اختراق حسابها ونشر محتوى خاص.",
        "violence_type": "doxxing",
        "source_platform": "telegram",
        "keywords": ["ابتزاز", "تليجرام", "طالبة", "صنعاء"],
        "severity": "high",
        "location_governorate": "sanaa",
        "location_city": "صنعاء",
        "latitude": 15.3694,
        "longitude": 44.1910,
        "incident_date": datetime(2026, 12, 8, 20, 10),
        "status": "resolved",
        "is_duplicate": False,
        "is_incomplete": False,
        "anonymized": True,
        "reporter_name": "مخفي",
        "reporter_contact": "مخفي",
        "attachments": [],
        "notes": "تم إغلاق الحساب المتسبب وتقديم الدعم للضحية.",
    },
]


def run():
    db = SessionLocal()
    try:
        if db.query(models.Incident).count() > 0:
            print("[seeds] Incidents already exist. Skipping seed.")
            return
        for s in SAMPLES:
            inc = models.Incident(**s)
            db.add(inc)
        db.commit()
        print(f"[seeds] Seeded {len(SAMPLES)} sample incidents.")
    finally:
        db.close()


if __name__ == "__main__":
    run()
