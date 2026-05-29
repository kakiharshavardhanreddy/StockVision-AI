from pydantic import BaseModel, EmailStr, Field


class WatchlistCreate(BaseModel):
    ticker: str = Field(..., min_length=1, max_length=16)


class UserCreate(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=8)


class UserLogin(BaseModel):
    email: EmailStr
    password: str
