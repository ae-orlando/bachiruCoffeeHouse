from pydantic import BaseModel, Field


class ContactCreate(BaseModel):
    name: str = Field(min_length=2, max_length=80)
    email: str = Field(pattern=r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
    message: str = Field(min_length=10, max_length=1000)


class ContactResponse(BaseModel):
    id: str
    status: str
    message: str
