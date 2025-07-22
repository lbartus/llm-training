from pydantic import BaseModel


# --- User Schemas -------------------------------------------------------------

class UserCreate(BaseModel):
    name: str
    email: str


class UserResponse(BaseModel):
    id: int
    name: str
    email: str

    class Config:
        from_attributes = True


# --- Product Schemas ----------------------------------------------------------

class ProductCreateRequest(BaseModel):
    name: str
    price: float
    description: str | None = None
    stock: int


class ProductUpdateRequest(BaseModel):
    name: str | None = None
    price: float | None = None
    description: str | None = None
    stock: int | None = None


class ProductResponse(BaseModel):
    id: int
    name: str
    price: float
    description: str | None = None
    stock: int

    class Config:
        from_attributes = True
