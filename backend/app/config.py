from pydantic_settings import BaseSettings
from typing import Optional
import os

class Settings(BaseSettings):
    """Application configuration settings"""
    
    # Database
    DATABASE_URL: str = "postgresql://user:password@localhost:5432/gro_matrix"
    
    # Security
    SECRET_KEY: str = "your-secret-key-here"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    
    # External API Keys
    GITHUB_API_TOKEN: Optional[str] = None
    JIRA_API_TOKEN: Optional[str] = None
    JIRA_SERVER_URL: Optional[str] = None
    SLACK_BOT_TOKEN: Optional[str] = None
    SLACK_SIGNING_SECRET: Optional[str] = None
    
    # Redis
    REDIS_URL: str = "redis://localhost:6379"
    
    # Application
    DEBUG: bool = True
    ENVIRONMENT: str = "development"
    LOG_LEVEL: str = "INFO"
    
    # GRO Matrix Configuration
    GRO_WEIGHTS_COMMUNICATION: float = 0.3
    GRO_WEIGHTS_PROCESS: float = 0.4
    GRO_WEIGHTS_COMPLEXITY: float = 0.3
    
    # Data Collection Intervals (in minutes)
    DATA_COLLECTION_INTERVAL: int = 60
    METRICS_CALCULATION_INTERVAL: int = 1440  # 24 hours
    
    class Config:
        env_file = ".env"
        case_sensitive = True

# Create settings instance
settings = Settings() 