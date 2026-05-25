from fastapi import APIRouter

from app.models.data import MENU_ITEMS, REVIEWS
from app.schemas.menu import MenuItem

router = APIRouter(prefix="/api", tags=["menu"])


@router.get("/menu", response_model=list[MenuItem])
def list_menu() -> list[dict]:
    return MENU_ITEMS


@router.get("/reviews")
def list_reviews() -> list[dict[str, str]]:
    return REVIEWS
