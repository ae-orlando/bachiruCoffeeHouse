from datetime import date, time
from pydantic import BaseModel, Field


class BookingItem(BaseModel):
    name: str
    quantity: int = Field(ge=1)


class BookingCreate(BaseModel):
    name: str = Field(min_length=2, max_length=80)
    phone: str = Field(min_length=7, max_length=30)
    date: date
    time: time
    guests: int = Field(ge=1, le=30)
    notes: str | None = Field(default=None, max_length=500)
    items: list[BookingItem] = Field(default_factory=list)


class BookingResponse(BookingCreate):
    id: str
    status: str
    message: str
