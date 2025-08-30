from sqlalchemy import Column, String, Integer, ForeignKey, Text
from sqlalchemy.orm import relationship
from .base import Base

class Organization(Base):
    """Organization model for multi-tenant support"""
    
    __tablename__ = "organizations"
    
    name = Column(String, nullable=False)
    domain = Column(String, unique=True, nullable=False)
    description = Column(Text, nullable=True)
    settings = Column(Text, nullable=True)  # JSON string for org-specific settings
    
    # Relationships
    teams = relationship("Team", back_populates="organization")
    employees = relationship("Employee", back_populates="organization")
    
    def __repr__(self) -> str:
        return f"<Organization(name='{self.name}', domain='{self.domain}')>"

class Team(Base):
    """Team model for grouping employees"""
    
    __tablename__ = "teams"
    
    name = Column(String, nullable=False)
    description = Column(Text, nullable=True)
    organization_id = Column(Integer, ForeignKey("organizations.id"), nullable=False)
    team_lead_id = Column(Integer, ForeignKey("employees.id"), nullable=True)
    
    # Relationships
    organization = relationship("Organization", back_populates="teams")
    team_lead = relationship("Employee", foreign_keys=[team_lead_id])
    employees = relationship("Employee", back_populates="team")
    
    def __repr__(self) -> str:
        return f"<Team(name='{self.name}', organization='{self.organization.name}')>" 