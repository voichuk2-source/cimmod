from pydantic import BaseModel
from typing import Dict, Any, List

class CalculatorData(BaseModel):
    type: str  # "phone", "laptop", "laptop-cleaning"
    data: Dict[str, Any]

class AdminLogin(BaseModel):
    password: str

class UpdateCalculatorData(BaseModel):
    type: str
    data: Dict[str, Any]