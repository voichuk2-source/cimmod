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
    DynamicService, CreateDynamicService, UpdateDynamicService, SubCategory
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

# Include the router in the main app
app.include_router(api_router)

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