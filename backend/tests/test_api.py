from datetime import date, time

from app.routes.bookings import create_booking
from app.routes.health import health_check
from app.routes.menu import list_menu
from app.schemas.booking import BookingCreate, BookingItem


def test_health_check():
    assert health_check() == {"status": "ok"}


def test_menu_items_are_available():
    assert len(list_menu()) >= 1


def test_create_booking():
    response = create_booking(
        BookingCreate(
            name="Jane Guest",
            phone="+254700000000",
            date=date(2026, 6, 1),
            time=time(10, 30),
            guests=2,
            notes="Window table",
            items=[BookingItem(name="Cappuccino", quantity=2)],
        )
    )

    assert response["status"] == "received"
