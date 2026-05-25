from fastapi import APIRouter

from app.schemas.booking import BookingCreate, BookingResponse
from app.services.in_memory_store import save_booking

router = APIRouter(prefix="/api/bookings", tags=["bookings"])


@router.post("", response_model=BookingResponse, status_code=201)
def create_booking(payload: BookingCreate) -> dict:
    record = save_booking(payload.model_dump(mode="json"))
    return {
        **record,
        "message": "Thank you. Your booking request has been received.",
    }
