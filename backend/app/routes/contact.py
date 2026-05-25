from fastapi import APIRouter

from app.schemas.contact import ContactCreate, ContactResponse
from app.services.in_memory_store import save_contact_message

router = APIRouter(prefix="/api/contact", tags=["contact"])


@router.post("", response_model=ContactResponse, status_code=201)
def create_contact_message(payload: ContactCreate) -> dict:
    record = save_contact_message(payload.model_dump(mode="json"))
    return {
        **record,
        "message": "Thank you. Your message has been received.",
    }
