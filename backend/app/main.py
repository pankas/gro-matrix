from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.orm import Session
from typing import List, Optional
import logging

from .database import get_db, create_tables
from .models import Employee, GROScore, CommunicationMetrics, ProcessMetrics, ComplexityMetrics
from .core.gro_engine import GROEngine
from .integrations.github_connector import GitHubConnector
from .integrations.jira_connector import JiraConnector
from .config import settings

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Create FastAPI app
app = FastAPI(
    title="GRO Matrix API",
    description="Growth and Development Tool API",
    version="1.0.0"
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Configure appropriately for production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Security
security = HTTPBearer()

# Initialize GRO engine
gro_engine = GROEngine()

@app.on_event("startup")
async def startup_event():
    """Initialize application on startup"""
    logger.info("Starting GRO Matrix API...")
    try:
        create_tables()
        logger.info("Database tables created successfully")
    except Exception as e:
        logger.error(f"Error creating database tables: {e}")

@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "GRO Matrix API",
        "version": "1.0.0",
        "status": "running"
    }

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy"}

# Employee endpoints
@app.get("/employees", response_model=List[dict])
async def get_employees(
    db: Session = Depends(get_db),
    team_id: Optional[int] = None,
    skip: int = 0,
    limit: int = 100
):
    """Get all employees with optional team filtering"""
    query = db.query(Employee)
    
    if team_id:
        query = query.filter(Employee.team_id == team_id)
    
    employees = query.offset(skip).limit(limit).all()
    return [employee.to_dict() for employee in employees]

@app.get("/employees/{employee_id}", response_model=dict)
async def get_employee(
    employee_id: int,
    db: Session = Depends(get_db)
):
    """Get a specific employee by ID"""
    employee = db.query(Employee).filter(Employee.id == employee_id).first()
    if not employee:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Employee not found"
        )
    return employee.to_dict()

# GRO Score endpoints
@app.get("/employees/{employee_id}/gro-score", response_model=dict)
async def get_employee_gro_score(
    employee_id: int,
    db: Session = Depends(get_db)
):
    """Get the latest GRO score for an employee"""
    gro_score = db.query(GROScore).filter(
        GROScore.employee_id == employee_id
    ).order_by(GROScore.date.desc()).first()
    
    if not gro_score:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="GRO score not found for this employee"
        )
    
    return gro_score.to_dict()

@app.get("/employees/{employee_id}/gro-score/history", response_model=List[dict])
async def get_employee_gro_score_history(
    employee_id: int,
    days_back: int = 30,
    db: Session = Depends(get_db)
):
    """Get GRO score history for an employee"""
    from datetime import datetime, timedelta
    
    cutoff_date = datetime.utcnow() - timedelta(days=days_back)
    
    gro_scores = db.query(GROScore).filter(
        GROScore.employee_id == employee_id,
        GROScore.date >= cutoff_date
    ).order_by(GROScore.date.desc()).all()
    
    return [score.to_dict() for score in gro_scores]

# Metrics endpoints
@app.get("/employees/{employee_id}/metrics/communication", response_model=dict)
async def get_communication_metrics(
    employee_id: int,
    db: Session = Depends(get_db)
):
    """Get communication metrics for an employee"""
    metrics = db.query(CommunicationMetrics).filter(
        CommunicationMetrics.employee_id == employee_id
    ).order_by(CommunicationMetrics.date.desc()).first()
    
    if not metrics:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Communication metrics not found"
        )
    
    return metrics.to_dict()

@app.get("/employees/{employee_id}/metrics/process", response_model=dict)
async def get_process_metrics(
    employee_id: int,
    db: Session = Depends(get_db)
):
    """Get process metrics for an employee"""
    metrics = db.query(ProcessMetrics).filter(
        ProcessMetrics.employee_id == employee_id
    ).order_by(ProcessMetrics.date.desc()).first()
    
    if not metrics:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Process metrics not found"
        )
    
    return metrics.to_dict()

@app.get("/employees/{employee_id}/metrics/complexity", response_model=dict)
async def get_complexity_metrics(
    employee_id: int,
    db: Session = Depends(get_db)
):
    """Get complexity metrics for an employee"""
    metrics = db.query(ComplexityMetrics).filter(
        ComplexityMetrics.employee_id == employee_id
    ).order_by(ComplexityMetrics.date.desc()).first()
    
    if not metrics:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Complexity metrics not found"
        )
    
    return metrics.to_dict()

# Insights and analysis endpoints
@app.get("/employees/{employee_id}/insights", response_model=dict)
async def get_employee_insights(
    employee_id: int,
    db: Session = Depends(get_db)
):
    """Get AI-generated insights for an employee"""
    # Get latest metrics
    comm_metrics = db.query(CommunicationMetrics).filter(
        CommunicationMetrics.employee_id == employee_id
    ).order_by(CommunicationMetrics.date.desc()).first()
    
    proc_metrics = db.query(ProcessMetrics).filter(
        ProcessMetrics.employee_id == employee_id
    ).order_by(ProcessMetrics.date.desc()).first()
    
    comp_metrics = db.query(ComplexityMetrics).filter(
        ComplexityMetrics.employee_id == employee_id
    ).order_by(ComplexityMetrics.date.desc()).first()
    
    if not all([comm_metrics, proc_metrics, comp_metrics]):
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Not all metrics are available for this employee"
        )
    
    # Calculate scores
    comm_score = comm_metrics.calculate_overall_score()
    proc_score = proc_metrics.calculate_overall_score()
    comp_score = comp_metrics.calculate_overall_score()
    
    # Generate insights
    insights = gro_engine.generate_insights(
        db, employee_id, comm_score, proc_score, comp_score
    )
    
    # Get trends
    trends = gro_engine.analyze_trends(db, employee_id)
    
    # Get peer comparison
    peer_comparison = gro_engine.calculate_peer_comparison(db, employee_id)
    
    return {
        "employee_id": employee_id,
        "scores": {
            "communication": comm_score,
            "process": proc_score,
            "complexity": comp_score
        },
        "trends": trends,
        "insights": insights,
        "peer_comparison": peer_comparison
    }

# Data collection endpoints
@app.post("/collect/github/{employee_id}")
async def collect_github_data(
    employee_id: int,
    repositories: List[str],
    db: Session = Depends(get_db)
):
    """Collect GitHub data for an employee"""
    try:
        # Get employee
        employee = db.query(Employee).filter(Employee.id == employee_id).first()
        if not employee:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Employee not found"
            )
        
        if not employee.github_username:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Employee has no GitHub username configured"
            )
        
        # Initialize GitHub connector
        github = GitHubConnector()
        
        # Collect data
        github_data = await github.collect_employee_data(
            employee.github_username,
            repositories
        )
        
        # TODO: Process and store the data in the database
        # This would involve updating the appropriate metrics tables
        
        return {
            "message": "GitHub data collected successfully",
            "employee_id": employee_id,
            "data_summary": {
                "pull_requests": github_data["pull_requests"],
                "commits": github_data["commits"]
            }
        }
        
    except Exception as e:
        logger.error(f"Error collecting GitHub data: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error collecting GitHub data: {str(e)}"
        )

@app.post("/collect/jira/{employee_id}")
async def collect_jira_data(
    employee_id: int,
    project_keys: List[str],
    db: Session = Depends(get_db)
):
    """Collect Jira data for an employee"""
    try:
        # Get employee
        employee = db.query(Employee).filter(Employee.id == employee_id).first()
        if not employee:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Employee not found"
            )
        
        if not employee.jira_username:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Employee has no Jira username configured"
            )
        
        # Initialize Jira connector
        jira = JiraConnector()
        
        # Collect data
        jira_data = await jira.collect_employee_data(
            employee.jira_username,
            project_keys
        )
        
        # TODO: Process and store the data in the database
        # This would involve updating the appropriate metrics tables
        
        return {
            "message": "Jira data collected successfully",
            "employee_id": employee_id,
            "data_summary": {
                "issues": jira_data["issues"],
                "worklog": jira_data["worklog"]
            }
        }
        
    except Exception as e:
        logger.error(f"Error collecting Jira data: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error collecting Jira data: {str(e)}"
        )

# Team and organization endpoints
@app.get("/teams/{team_id}/gro-scores", response_model=List[dict])
async def get_team_gro_scores(
    team_id: int,
    db: Session = Depends(get_db)
):
    """Get GRO scores for all employees in a team"""
    # Get team members
    team_members = db.query(Employee).filter(Employee.team_id == team_id).all()
    member_ids = [member.id for member in team_members]
    
    # Get latest GRO scores for each member
    gro_scores = []
    for member_id in member_ids:
        score = db.query(GROScore).filter(
            GROScore.employee_id == member_id
        ).order_by(GROScore.date.desc()).first()
        
        if score:
            gro_scores.append(score.to_dict())
    
    return gro_scores

@app.get("/teams/{team_id}/analytics", response_model=dict)
async def get_team_analytics(
    team_id: int,
    db: Session = Depends(get_db)
):
    """Get team-level analytics and insights"""
    # Get team members
    team_members = db.query(Employee).filter(Employee.team_id == team_id).all()
    member_ids = [member.id for member in team_members]
    
    if not member_ids:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="No team members found"
        )
    
    # Get latest GRO scores for all members
    gro_scores = db.query(GROScore).filter(
        GROScore.employee_id.in_(member_ids)
    ).order_by(GROScore.employee_id, GROScore.date.desc()).all()
    
    # Group by employee and get latest score
    employee_latest_scores = {}
    for score in gro_scores:
        if score.employee_id not in employee_latest_scores:
            employee_latest_scores[score.employee_id] = score
    
    if not employee_latest_scores:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="No GRO scores found for team members"
        )
    
    # Calculate team averages
    comm_scores = [score.communication_score for score in employee_latest_scores.values()]
    proc_scores = [score.process_score for score in employee_latest_scores.values()]
    comp_scores = [score.complexity_score for score in employee_latest_scores.values()]
    overall_scores = [score.overall_score for score in employee_latest_scores.values()]
    
    team_averages = {
        "communication": sum(comm_scores) / len(comm_scores),
        "process": sum(proc_scores) / len(proc_scores),
        "complexity": sum(comp_scores) / len(comp_scores),
        "overall": sum(overall_scores) / len(overall_scores)
    }
    
    # Identify top performers and areas for improvement
    top_performers = sorted(
        employee_latest_scores.items(),
        key=lambda x: x[1].overall_score,
        reverse=True
    )[:3]
    
    # Find bottlenecks (areas with lowest scores)
    bottleneck_areas = []
    if team_averages["communication"] < 70:
        bottleneck_areas.append("Communication effectiveness")
    if team_averages["process"] < 70:
        bottleneck_areas.append("Process adherence")
    if team_averages["complexity"] < 70:
        bottleneck_areas.append("Task complexity and impact")
    
    return {
        "team_id": team_id,
        "member_count": len(team_members),
        "team_averages": team_averages,
        "top_performers": [
            {
                "employee_id": emp_id,
                "score": score.overall_score,
                "name": db.query(Employee).filter(Employee.id == emp_id).first().user.full_name
            }
            for emp_id, score in top_performers
        ],
        "bottleneck_areas": bottleneck_areas,
        "recommendations": [
            "Schedule team workshops for identified bottleneck areas",
            "Implement peer mentoring programs",
            "Review and optimize team processes"
        ]
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000) 