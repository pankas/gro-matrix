from sqlalchemy import Column, String, Integer, ForeignKey, Boolean, JSON, Text, DateTime
from sqlalchemy.orm import relationship
from .base import Base

class Integration(Base):
    """External system integration configuration"""
    
    __tablename__ = "integrations"
    
    organization_id = Column(Integer, ForeignKey("organizations.id"), nullable=False)
    integration_type = Column(String, nullable=False)  # "github", "jira", "slack", "email"
    name = Column(String, nullable=False)
    is_active = Column(Boolean, default=True, nullable=False)
    
    # Configuration
    config = Column(JSON, nullable=False)  # API keys, URLs, etc.
    webhook_url = Column(String, nullable=True)
    last_sync = Column(DateTime, nullable=True)
    sync_frequency = Column(Integer, default=60)  # minutes
    
    # Status
    status = Column(String, default="active")  # "active", "error", "disabled"
    error_message = Column(Text, nullable=True)
    
    # Relationships
    organization = relationship("Organization")
    integration_data = relationship("IntegrationData", back_populates="integration")
    
    def __repr__(self) -> str:
        return f"<Integration(type='{self.integration_type}', name='{self.name}')>"

class IntegrationData(Base):
    """Raw data collected from external integrations"""
    
    __tablename__ = "integration_data"
    
    integration_id = Column(Integer, ForeignKey("integrations.id"), nullable=False)
    employee_id = Column(Integer, ForeignKey("employees.id"), nullable=True)
    external_id = Column(String, nullable=False)  # ID from external system
    data_type = Column(String, nullable=False)  # "pr", "issue", "message", "commit"
    
    # Raw data
    raw_data = Column(JSON, nullable=False)
    processed_data = Column(JSON, nullable=True)  # Cleaned/extracted data
    
    # Metadata
    source_url = Column(String, nullable=True)
    created_at_external = Column(DateTime, nullable=True)
    updated_at_external = Column(DateTime, nullable=True)
    
    # Processing status
    is_processed = Column(Boolean, default=False, nullable=False)
    processing_errors = Column(Text, nullable=True)
    
    # Relationships
    integration = relationship("Integration", back_populates="integration_data")
    employee = relationship("Employee")
    
    def __repr__(self) -> str:
        return f"<IntegrationData(type='{self.data_type}', external_id='{self.external_id}')>" 