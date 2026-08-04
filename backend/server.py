from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import html
import httpx
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Emergent managed email proxy. This is a CONSTANT — never read it from env.
EMAIL_BASE_URL = "https://integrations.emergentagent.com"
EMAIL_KEY = os.environ["EMERGENT_EMAIL_KEY"]
EMAIL_FROM_NAME = os.environ["EMAIL_FROM_NAME"]
CONTACT_RECIPIENT_EMAIL = os.environ["CONTACT_RECIPIENT_EMAIL"]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class StatusCheckCreate(BaseModel):
    client_name: str


class ContactSubmission(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    nom: str = Field(..., min_length=1, max_length=120)
    etablissement: Optional[str] = Field("", max_length=160)
    telephone: str = Field(..., min_length=1, max_length=40)
    message: Optional[str] = Field("", max_length=3000)
    pack: Optional[str] = Field("", max_length=120)


def build_contact_email_html(data: ContactSubmission) -> str:
    nom = html.escape(data.nom)
    etablissement = html.escape(data.etablissement or "—")
    telephone = html.escape(data.telephone)
    pack_row = ""
    if data.pack:
        pack_row = f"""
            <tr>
              <td style="padding:8px 0;color:#475569;font-size:14px;width:150px;">Pack concerné</td>
              <td style="padding:8px 0;color:#0F172A;font-size:14px;font-weight:600;">{html.escape(data.pack)}</td>
            </tr>"""
    message = html.escape(data.message or "—").replace("\n", "<br/>")
    return f"""
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F4F7FB;padding:32px 0;font-family:Arial,Helvetica,sans-serif;">
      <tr><td align="center">
        <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="background:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #E2E8F0;">
          <tr><td style="background:#0B3D8F;padding:24px 32px;">
            <div style="color:#FFFFFF;font-size:18px;font-weight:700;letter-spacing:-0.5px;">INFONEXUS CONSULTING</div>
            <div style="color:#BFDBFE;font-size:13px;margin-top:4px;">Nouvelle demande de contact</div>
          </td></tr>
          <tr><td style="padding:28px 32px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
              <tr>
                <td style="padding:8px 0;color:#475569;font-size:14px;width:150px;">Nom</td>
                <td style="padding:8px 0;color:#0F172A;font-size:14px;font-weight:600;">{nom}</td>
              </tr>
              <tr>
                <td style="padding:8px 0;color:#475569;font-size:14px;">Établissement</td>
                <td style="padding:8px 0;color:#0F172A;font-size:14px;font-weight:600;">{etablissement}</td>
              </tr>
              <tr>
                <td style="padding:8px 0;color:#475569;font-size:14px;">Téléphone</td>
                <td style="padding:8px 0;color:#0F172A;font-size:14px;font-weight:600;"><a href="tel:{telephone}" style="color:#1E88E5;text-decoration:none;">{telephone}</a></td>
              </tr>{pack_row}
            </table>
            <div style="margin-top:20px;padding-top:20px;border-top:1px solid #E2E8F0;">
              <div style="color:#475569;font-size:14px;margin-bottom:8px;">Message</div>
              <div style="color:#0F172A;font-size:14px;line-height:1.6;">{message}</div>
            </div>
          </td></tr>
          <tr><td style="background:#F8FAFC;padding:16px 32px;color:#94A3B8;font-size:12px;">
            Envoyé automatiquement depuis le site Infonexus Consulting.
          </td></tr>
        </table>
      </td></tr>
    </table>
    """


# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}


@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_obj = StatusCheck(**input.model_dump())
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    _ = await db.status_checks.insert_one(doc)
    return status_obj


@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    return status_checks


@api_router.post("/contact")
async def submit_contact(submission: ContactSubmission):
    record = submission.model_dump()
    record["id"] = str(uuid.uuid4())
    record["created_at"] = datetime.now(timezone.utc).isoformat()
    await db.contact_submissions.insert_one(dict(record))

    subject = f"Nouvelle demande — {submission.nom}"
    if submission.etablissement:
        subject += f" ({submission.etablissement})"

    payload = {
        "to": [CONTACT_RECIPIENT_EMAIL],
        "subject": subject,
        "html": build_contact_email_html(submission),
        "from_name": EMAIL_FROM_NAME,
        "contact_email": None,
    }
    payload.pop("contact_email")

    try:
        async with httpx.AsyncClient(timeout=30) as http_client:
            resp = await http_client.post(
                f"{EMAIL_BASE_URL}/api/v1/email/send",
                headers={"X-Email-Key": EMAIL_KEY},
                json=payload,
            )
        resp.raise_for_status()
    except httpx.HTTPStatusError as e:
        logger.error(f"Email send failed: {e.response.status_code} {e.response.text}")
        raise HTTPException(status_code=502, detail="Impossible d'envoyer votre demande pour le moment.")
    except Exception as e:
        logger.error(f"Email send error: {str(e)}")
        raise HTTPException(status_code=500, detail="Impossible d'envoyer votre demande pour le moment.")

    return {"status": "success", "message": "Votre demande a bien été envoyée. Nous vous recontactons rapidement."}


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
