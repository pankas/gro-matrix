from sqlalchemy import Column, String, Integer, ForeignKey, Enum, Date, Boolean
from sqlalchemy.orm import relationship
import enum
from .base import Base

class EmployeeLevel(enum.Enum):
    """Employee seniority levels"""
    JUNIOR = "junior"
    MID_LEVEL = "mid_level"
    SENIOR = "senior"
    STAFF = "staff"
    PRINCIPAL = "principal"

class EmployeeRole(enum.Enum):
    """Employee roles in the organization"""
    SOFTWARE_ENGINEER = "software_engineer"
    PRODUCT_MANAGER = "product_manager"
    DESIGNER = "designer"
    DATA_SCIENTIST = "data_scientist"
    DEVOPS_ENGINEER = "devops_engineer"
    QA_ENGINEER = "qa_engineer"
    TECH_LEAD = "tech_lead"
    ENGINEERING_MANAGER = "engineering_manager"

class Employee(Base):
    """Employee model with organizational and role information"""
    
    __tablename__ = "employees"
    
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    employee_id = Column(String, unique=True, index=True, nullable=False)  # Company employee ID
    role = Column(Enum(EmployeeRole), nullable=False)
    level = Column(Enum(EmployeeLevel), nullable=False)
    team_id = Column(Integer, ForeignKey("teams.id"), nullable=True)
    manager_id = Column(Integer, ForeignKey("employees.id"), nullable=True)
    hire_date = Column(Date, nullable=False)
    is_active = Column(Boolean, default=True, nullable=False)
    
    # External system identifiers
    github_username = Column(String, nullable=True)
    jira_username = Column(String, nullable=True)
    slack_user_id = Column(String, nullable=True)
    
    # Relationships
    user = relationship("User", back_populates="employee")
    team = relationship("Team", back_populates="employees")
    manager = relationship("Employee", remote_side=[id], backref="direct_reports")
    
    # Metrics relationships
    communication_metrics = relationship("CommunicationMetrics", back_populates="employee")
    process_metrics = relationship("ProcessMetrics", back_populates="employee")
    complexity_metrics = relationship("ComplexityMetrics", back_populates="employee")
    gro_scores = relationship("GROScore", back_populates="employee")
    
    def __repr__(self) -> str:
        return f"<Employee(employee_id='{self.employee_id}', role='{self.role.value}')>" 