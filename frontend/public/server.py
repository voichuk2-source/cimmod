from fastapi import FastAPI, APIRouter, HTTPException, Depends, UploadFile, File
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from fastapi.staticfiles import StaticFiles
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Dict, Any
import uuid
from datetime import datetime, timedelta
import jwt
import shutil
import re
from models import (
    CalculatorData, AdminLogin, UpdateCalculatorData,
    PriceItem, ServiceItem, SocialLinks, PageContent, ImageUpload,
    DynamicService, CreateDynamicService, UpdateDynamicService, SubCategory,
    CarouselSlide, GalleryImage, AnalyticsVisit
)


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class StatusCheckCreate(BaseModel):
    client_name: str

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    # Exclude MongoDB's _id field from the query results
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks

# Admin authentication
SECRET_KEY = os.environ.get('ADMIN_SECRET', 'your-secret-key-change-in-production')
ADMIN_USERNAME = os.environ.get('ADMIN_USERNAME', 'admin')
ADMIN_PASSWORD = os.environ.get('ADMIN_PASSWORD', 'simm11223344')
security = HTTPBearer()

def create_token(data: dict):
    expire = datetime.utcnow() + timedelta(hours=24)
    data.update({"exp": expire})
    return jwt.encode(data, SECRET_KEY, algorithm="HS256")

def verify_token(credentials: HTTPAuthorizationCredentials = Depends(security)):
    try:
        payload = jwt.decode(credentials.credentials, SECRET_KEY, algorithms=["HS256"])
        return payload
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Invalid token")

# Admin endpoints
@api_router.post("/admin/login")
async def admin_login(login: AdminLogin):
    if login.username == ADMIN_USERNAME and login.password == ADMIN_PASSWORD:
        token = create_token({"admin": True, "username": login.username})
        return {"token": token, "message": "Login successful"}
    raise HTTPException(status_code=401, detail="Invalid credentials")

@api_router.get("/admin/calculator-data")
async def get_calculator_data(user = Depends(verify_token)):
    # Get all calculator data from database
    phone_data = await db.calculator_data.find_one({"type": "phone"})
    laptop_data = await db.calculator_data.find_one({"type": "laptop"})
    cleaning_data = await db.calculator_data.find_one({"type": "laptop-cleaning"})
    
    return {
        "phone": phone_data.get("data") if phone_data else None,
        "laptop": laptop_data.get("data") if laptop_data else None,
        "laptop_cleaning": cleaning_data.get("data") if cleaning_data else None
    }

@api_router.put("/admin/calculator-data")
async def update_calculator_data(update: UpdateCalculatorData, user = Depends(verify_token)):
    # Update calculator data in database
    result = await db.calculator_data.update_one(
        {"type": update.type},
        {"$set": {"data": update.data, "type": update.type}},
        upsert=True
    )
    return {"message": "Data updated successfully", "type": update.type}

# Public endpoints for calculator data
@api_router.get("/calculator-data/{data_type}")
async def get_public_calculator_data(data_type: str):
    data = await db.calculator_data.find_one({"type": data_type})
    if not data:
        raise HTTPException(status_code=404, detail="Data not found")
    return data.get("data", {})

# Prices endpoints
@api_router.get("/prices", response_model=List[Dict[str, Any]])
async def get_prices():
    prices = await db.prices.find({}, {"_id": 0}).to_list(1000)
    return prices

@api_router.put("/admin/prices")
async def update_prices(prices: List[PriceItem], user = Depends(verify_token)):
    # Удаляем все старые цены
    await db.prices.delete_many({})
    # Вставляем новые
    prices_dict = [price.dict() for price in prices]
    if prices_dict:
        await db.prices.insert_many(prices_dict)
    return {"message": "Prices updated successfully"}

# Services endpoints
@api_router.get("/services", response_model=List[Dict[str, Any]])
async def get_services():
    services = await db.services.find({}, {"_id": 0}).to_list(1000)
    return services

@api_router.put("/admin/services")
async def update_services(services: List[ServiceItem], user = Depends(verify_token)):
    await db.services.delete_many({})
    services_dict = [service.dict() for service in services]
    if services_dict:
        await db.services.insert_many(services_dict)
    return {"message": "Services updated successfully"}

# Social links endpoints
@api_router.get("/social-links")
async def get_social_links():
    links = await db.social_links.find_one({})
    if not links:
        return {"instagram": "https://www.instagram.com/cimm.od.ua/", "telegram": "", "tiktok": ""}
    return {"instagram": links.get("instagram", ""), "telegram": links.get("telegram", ""), "tiktok": links.get("tiktok", "")}

@api_router.put("/admin/social-links")
async def update_social_links(links: SocialLinks, user = Depends(verify_token)):
    await db.social_links.delete_many({})
    await db.social_links.insert_one(links.dict())
    return {"message": "Social links updated successfully"}

# Page content endpoints
@api_router.get("/page-content/{page_name}")
async def get_page_content(page_name: str):
    content = await db.page_content.find_one({"page": page_name})
    if not content:
        return {"page": page_name, "content": {}}
    return {"page": content.get("page"), "content": content.get("content", {})}

@api_router.put("/admin/page-content")
async def update_page_content(page_content: PageContent, user = Depends(verify_token)):
    await db.page_content.update_one(
        {"page": page_content.page},
        {"$set": {"page": page_content.page, "content": page_content.content}},
        upsert=True
    )
    return {"message": "Page content updated successfully"}

# Helper function to create slug from title
def create_slug(title: str) -> str:
    # Convert to lowercase and replace spaces with hyphens
    slug = title.lower()
    slug = re.sub(r'[^\w\s-]', '', slug)
    slug = re.sub(r'[-\s]+', '-', slug)
    return slug

# Image upload endpoint
@api_router.post("/admin/upload-image")
async def upload_image(file: UploadFile = File(...), user = Depends(verify_token)):
    try:
        # Create uploads directory if it doesn't exist
        upload_dir = ROOT_DIR / "uploads"
        upload_dir.mkdir(exist_ok=True)
        
        # Generate unique filename
        file_extension = Path(file.filename).suffix
        unique_filename = f"{uuid.uuid4()}{file_extension}"
        file_path = upload_dir / unique_filename
        
        # Save file
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
        
        # Return URL (will be served via static files)
        file_url = f"/uploads/{unique_filename}"
        
        return {"url": file_url, "filename": unique_filename}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Upload failed: {str(e)}")

# Dynamic Services endpoints
@api_router.get("/dynamic-services")
async def get_dynamic_services():
    services = await db.dynamic_services.find({}, {"_id": 0}).to_list(1000)
    return services

@api_router.get("/dynamic-services/{slug}")
async def get_dynamic_service(slug: str):
    service = await db.dynamic_services.find_one({"slug": slug}, {"_id": 0})
    if not service:
        raise HTTPException(status_code=404, detail="Service not found")
    return service

@api_router.post("/admin/dynamic-services")
async def create_dynamic_service(service: CreateDynamicService, user = Depends(verify_token)):
    # Create slug from title
    slug = create_slug(service.title)
    
    # Check if slug already exists
    existing = await db.dynamic_services.find_one({"slug": slug})
    if existing:
        # Add number to make unique
        counter = 1
        while existing:
            new_slug = f"{slug}-{counter}"
            existing = await db.dynamic_services.find_one({"slug": new_slug})
            counter += 1
        slug = new_slug
    
    # Create service document
    service_id = str(uuid.uuid4())
    service_doc = {
        "id": service_id,
        "slug": slug,
        **service.dict()
    }
    
    await db.dynamic_services.insert_one(service_doc)
    
    return {"message": "Service created successfully", "id": service_id, "slug": slug}

@api_router.put("/admin/dynamic-services/{service_id}")
async def update_dynamic_service(service_id: str, service: UpdateDynamicService, user = Depends(verify_token)):
    # Get existing service
    existing = await db.dynamic_services.find_one({"id": service_id})
    if not existing:
        raise HTTPException(status_code=404, detail="Service not found")
    
    # Prepare update data
    update_data = {k: v for k, v in service.dict().items() if v is not None}
    
    # If title is updated, update slug too
    if "title" in update_data:
        new_slug = create_slug(update_data["title"])
        # Check if new slug is different and unique
        if new_slug != existing["slug"]:
            slug_exists = await db.dynamic_services.find_one({"slug": new_slug, "id": {"$ne": service_id}})
            if not slug_exists:
                update_data["slug"] = new_slug
    
    await db.dynamic_services.update_one(
        {"id": service_id},
        {"$set": update_data}
    )
    
    return {"message": "Service updated successfully"}

@api_router.delete("/admin/dynamic-services/{service_id}")
async def delete_dynamic_service(service_id: str, user = Depends(verify_token)):
    result = await db.dynamic_services.delete_one({"id": service_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Service not found")
    return {"message": "Service deleted successfully"}

# Carousel endpoints
@api_router.get("/carousel")
async def get_carousel():
    carousel = await db.carousel.find({}, {"_id": 0}).to_list(100)
    # If empty, seed default data
    if not carousel:
        default_carousel = [
            {
                "id": 1,
                "title": "Ремонт ноутбуків",
                "description": "Професійний ремонт будь-якої складності",
                "link": "/laptops",
                "buttonText": "Детальніше",
                "image": "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=1200&q=80"
            },
            {
                "id": 2,
                "title": "Чистка ноутбуків",
                "description": "Професійна чистка від пилу та заміна термопасти",
                "link": "/laptop-cleaning",
                "buttonText": "Детальніше",
                "image": "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?w=1200&q=80"
            },
            {
                "id": 3,
                "title": "Ремонт телефонів",
                "description": "Швидкий ремонт iPhone, Samsung, Xiaomi",
                "link": "/phones",
                "buttonText": "Детальніше",
                "image": "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=1200&q=80"
            }
        ]
        await db.carousel.insert_many(default_carousel)
        carousel = default_carousel
    return carousel

@api_router.put("/admin/carousel")
async def update_carousel(slides: List[CarouselSlide], user = Depends(verify_token)):
    # Delete all existing slides
    await db.carousel.delete_many({})
    # Insert new slides
    if slides:
        await db.carousel.insert_many([slide.dict() for slide in slides])
    return {"message": "Carousel updated successfully"}

# Gallery endpoints
@api_router.get("/gallery")
async def get_gallery():
    gallery = await db.gallery.find({}, {"_id": 0}).to_list(100)
    # If empty, seed default data from mockGallery
    if not gallery:
        default_gallery = [
            {"id": 1, "url": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80", "title": "Ремонт ноутбука", "category": "work"},
            {"id": 2, "url": "https://images.unsplash.com/photo-1593642532871-8b12e02d091c?w=800&q=80", "title": "Ремонт телефона", "category": "work"},
            {"id": 3, "url": "https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=800&q=80", "title": "Чистка техніки", "category": "work"},
            {"id": 4, "url": "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&q=80", "title": "Робота з ноутбуками", "category": "work"},
            {"id": 5, "url": "https://images.unsplash.com/photo-1616588589676-62b3bd4ff6d2?w=800&q=80", "title": "Ремонт консолі", "category": "work"},
            {"id": 6, "url": "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=800&q=80", "title": "Збірка ПК", "category": "work"}
        ]
        await db.gallery.insert_many(default_gallery)
        gallery = default_gallery
    return gallery

@api_router.put("/admin/gallery")
async def update_gallery(images: List[GalleryImage], user = Depends(verify_token)):
    # Delete all existing images
    await db.gallery.delete_many({})
    # Insert new images
    if images:
        await db.gallery.insert_many([img.dict() for img in images])
    return {"message": "Gallery updated successfully"}

# Analytics endpoints
@api_router.post("/analytics/visit")
async def track_visit(visit: AnalyticsVisit):
    """Track page visit - public endpoint"""
    visit_data = visit.dict()
    visit_data['timestamp'] = datetime.now(timezone.utc).isoformat()
    await db.analytics.insert_one(visit_data)
    return {"status": "ok"}

@api_router.get("/admin/analytics/stats")
async def get_analytics_stats(user = Depends(verify_token), days: int = 30):
    """Get analytics statistics for admin"""
    from datetime import timedelta
    
    # Calculate date range
    end_date = datetime.now(timezone.utc)
    start_date = end_date - timedelta(days=days)
    
    # Get all visits in date range
    visits = await db.analytics.find({
        "timestamp": {"$gte": start_date.isoformat()}
    }).to_list(10000)
    
    # Calculate statistics
    total_visits = len(visits)
    
    # Top pages
    page_counts = {}
    for visit in visits:
        page = visit.get('page', '/')
        page_counts[page] = page_counts.get(page, 0) + 1
    top_pages = sorted(page_counts.items(), key=lambda x: x[1], reverse=True)[:10]
    
    # Referrers (sources)
    referrer_counts = {}
    for visit in visits:
        ref = visit.get('referrer', 'Direct')
        if not ref or ref == 'null':
            ref = 'Direct'
        elif 'google' in ref.lower():
            ref = 'Google'
        elif 'facebook' in ref.lower() or 'fb' in ref.lower():
            ref = 'Facebook'
        elif 'instagram' in ref.lower():
            ref = 'Instagram'
        elif 'tiktok' in ref.lower():
            ref = 'TikTok'
        else:
            ref = 'Other'
        referrer_counts[ref] = referrer_counts.get(ref, 0) + 1
    top_referrers = sorted(referrer_counts.items(), key=lambda x: x[1], reverse=True)[:10]
    
    # Geography (cities)
    city_counts = {}
    for visit in visits:
        city = visit.get('city', 'Unknown')
        if city:
            city_counts[city] = city_counts.get(city, 0) + 1
    top_cities = sorted(city_counts.items(), key=lambda x: x[1], reverse=True)[:10]
    
    # Visits by day
    daily_visits = {}
    for visit in visits:
        date_str = visit.get('timestamp', '')[:10]  # Get YYYY-MM-DD
        daily_visits[date_str] = daily_visits.get(date_str, 0) + 1
    
    return {
        "total_visits": total_visits,
        "top_pages": [{"page": p, "visits": c} for p, c in top_pages],
        "top_referrers": [{"source": r, "visits": c} for r, c in top_referrers],
        "top_cities": [{"city": c, "visits": v} for c, v in top_cities],
        "daily_visits": [{"date": d, "visits": v} for d, v in sorted(daily_visits.items())]
    }

# Include the router in the main app
app.include_router(api_router)

# Serve uploaded images
uploads_dir = str(ROOT_DIR / "uploads")
os.makedirs(uploads_dir, exist_ok=True)
app.mount("/uploads", StaticFiles(directory=uploads_dir), name="uploads")

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()