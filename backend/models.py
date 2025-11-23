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
    link: Optional[str] = None  # Link to service page
    image: Optional[str] = None  # Service image URL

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

class SubCategory(BaseModel):
    id: str
    title: str
    description: str
    price: str
    features: Optional[List[str]] = []
    image: Optional[str] = None

class CarouselSlide(BaseModel):
    id: int
    title: str
    description: str
    image: str
    link: str
    buttonText: str

class GalleryImage(BaseModel):
    id: int
    url: str
    title: Optional[str] = None
    category: Optional[str] = "work"
    link: Optional[str] = None  # Link when clicking on image

class AnalyticsVisit(BaseModel):
    timestamp: str
    page: str
    referrer: Optional[str] = None
    userAgent: Optional[str] = None
    ip: Optional[str] = None
    country: Optional[str] = None
    city: Optional[str] = None

class DynamicService(BaseModel):
    id: str
    slug: str  # URL slug for the service page
    icon: str
    title: str
    description: str
    heroImage: Optional[str] = None
    features: List[str]
    subCategories: Optional[List[SubCategory]] = []
    content: Optional[Dict[str, Any]] = {}  # Additional page content
    
class CreateDynamicService(BaseModel):
    icon: str
    title: str
    description: str
    heroImage: Optional[str] = None
    features: List[str]
    subCategories: Optional[List[SubCategory]] = []
    content: Optional[Dict[str, Any]] = {}

class UpdateDynamicService(BaseModel):
    icon: Optional[str] = None
    title: Optional[str] = None
    description: Optional[str] = None
    heroImage: Optional[str] = None
    features: Optional[List[str]] = None
    subCategories: Optional[List[SubCategory]] = None
    content: Optional[Dict[str, Any]] = None