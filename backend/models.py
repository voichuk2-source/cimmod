from pydantic import BaseModel
from typing import Dict, Any, List, Optional

class CalculatorData(BaseModel):
    type: str  # "phone", "laptop", "laptop-cleaning"
    data: Dict[str, Any]

class AdminLogin(BaseModel):
    username: str
    password: str

class UpdateCalculatorData(BaseModel):
    type: str
    data: Dict[str, Any]

class PriceItem(BaseModel):
    id: int
    service: str
    price: str

class ServiceItem(BaseModel):
    id: int
    icon: str
    title: str
    description: str
    features: List[str]

class SocialLinks(BaseModel):
    instagram: str
    telegram: str
    tiktok: str

class PageContent(BaseModel):
    page: str  # "home", "phones", "laptops", etc.
    content: Dict[str, Any]

class ImageUpload(BaseModel):
    filename: str
    url: str
    category: str  # "service", "gallery", "hero"