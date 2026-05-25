from uuid import uuid4

BOOKINGS: list[dict] = []
CONTACT_MESSAGES: list[dict] = []


def save_booking(payload: dict) -> dict:
    record = {"id": str(uuid4()), "status": "received", **payload}
    BOOKINGS.append(record)
    return record


def save_contact_message(payload: dict) -> dict:
    record = {"id": str(uuid4()), "status": "received", **payload}
    CONTACT_MESSAGES.append(record)
    return record
