from pydantic import BaseModel


class MenuItem(BaseModel):
    id: int
    name: str
    category: str
    description: str
    price: int
    image: str
