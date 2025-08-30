from typing import Dict, List, Tuple, Optional
from datetime import datetime, timedelta
import numpy as np
from sqlalchemy.orm import Session
from ..models import (
    CommunicationMetrics, ProcessMetrics, ComplexityMetrics, 
    GROScore, Employee, MetricSnapshot
)
from ..config import settings

class GROEngine:
    """Core engine for calculating GRO scores and generating insights"""
    
    def __init__(self):
        self.weights = {
            'communication': float(settings.GRO_WEIGHTS_COMMUNICATION),
            'process': float(settings.GRO_WEIGHTS_PROCESS),
            'complexity': float(settings.GRO_WEIGHTS_COMPLEXITY)
        }
    
    def calculate_gro_score(
        self,
        communication_score: float,
        process_score: float,
        complexity_score: float
    ) -> float:
        """Calculate overall GRO score from individual factor scores"""
        return (
            communication_score * self.weights['communication'] +
            process_score * self.weights['process'] +
            complexity_score * self.weights['complexity']
        )
    
    def analyze_trends(
        self,
        db: Session,
        employee_id: int,
        days_back: int = 30
    ) -> Dict[str, str]:
        """Analyze trends for each factor over the specified period"""
        cutoff_date = datetime.utcnow() - timedelta(days=days_back)
        
        # Get historical scores
        comm_scores = db.query(CommunicationMetrics).filter(
            CommunicationMetrics.employee_id == employee_id,
            CommunicationMetrics.date >= cutoff_date
        ).order_by(CommunicationMetrics.date).all()
        
        proc_scores = db.query(ProcessMetrics).filter(
            ProcessMetrics.employee_id == employee_id,
            ProcessMetrics.date >= cutoff_date
        ).order_by(ProcessMetrics.date).all()
        
        comp_scores = db.query(ComplexityMetrics).filter(
            ComplexityMetrics.employee_id == employee_id,
            ComplexityMetrics.date >= cutoff_date
        ).order_by(ComplexityMetrics.date).all()
        
        # Calculate trends
        trends = {}
        
        if len(comm_scores) >= 2:
            trends['communication'] = self._calculate_trend(
                [score.calculate_overall_score() for score in comm_scores]
            )
        
        if len(proc_scores) >= 2:
            trends['process'] = self._calculate_trend(
                [score.calculate_overall_score() for score in proc_scores]
            )
        
        if len(comp_scores) >= 2:
            trends['complexity'] = self._calculate_trend(
                [score.calculate_overall_score() for score in comp_scores]
            )
        
        return trends
    
    def _calculate_trend(self, scores: List[float]) -> str:
        """Calculate trend direction from a list of scores"""
        if len(scores) < 2:
            return "stable"
        
        # Simple linear regression slope
        x = np.arange(len(scores))
        y = np.array(scores)
        
        if len(scores) == 2:
            slope = scores[1] - scores[0]
        else:
            slope = np.polyfit(x, y, 1)[0]
        
        # Determine trend based on slope
        if slope > 1.0:  # Improving by more than 1 point per period
            return "improving"
        elif slope < -1.0:  # Declining by more than 1 point per period
            return "declining"
        else:
            return "stable"
    
    def generate_insights(
        self,
        db: Session,
        employee_id: int,
        communication_score: float,
        process_score: float,
        complexity_score: float
    ) -> Dict[str, List[str]]:
        """Generate AI-powered insights and recommendations"""
        insights = {
            'strengths': [],
            'improvement_areas': [],
            'action_items': []
        }
        
        # Communication insights
        if communication_score >= 80:
            insights['strengths'].append("Excellent communication effectiveness")
        elif communication_score <= 60:
            insights['improvement_areas'].append("Communication effectiveness needs improvement")
            insights['action_items'].append("Review communication guidelines and consider messaging templates")
        
        # Process insights
        if process_score >= 85:
            insights['strengths'].append("Outstanding process adherence and workflow efficiency")
        elif process_score <= 65:
            insights['improvement_areas'].append("Process adherence could be improved")
            insights['action_items'].append("Focus on smaller PRs and better documentation")
        
        # Complexity insights
        if complexity_score >= 80:
            insights['strengths'].append("High-impact work with excellent complexity management")
        elif complexity_score <= 60:
            insights['improvement_areas'].append("Consider taking on more complex, high-impact projects")
            insights['action_items'].append("Discuss growth opportunities with your manager")
        
        # Generate specific action items based on scores
        if communication_score < 70:
            insights['action_items'].append("Schedule a communication workshop or review best practices")
        
        if process_score < 70:
            insights['action_items'].append("Review CI/CD pipeline and consider automation improvements")
        
        if complexity_score < 70:
            insights['action_items'].append("Identify a stretch project to build new skills")
        
        return insights
    
    def calculate_peer_comparison(
        self,
        db: Session,
        employee_id: int,
        team_id: Optional[int] = None
    ) -> Dict[str, Dict[str, float]]:
        """Calculate how an employee compares to their peers"""
        # Get employee's team if not specified
        if not team_id:
            employee = db.query(Employee).filter(Employee.id == employee_id).first()
            team_id = employee.team_id if employee else None
        
        if not team_id:
            return {}
        
        # Get all team members
        team_members = db.query(Employee).filter(Employee.team_id == team_id).all()
        team_member_ids = [member.id for member in team_members]
        
        # Get latest scores for all team members
        latest_scores = db.query(GROScore).filter(
            GROScore.employee_id.in_(team_member_ids)
        ).order_by(GROScore.employee_id, GROScore.date.desc()).all()
        
        # Group by employee and get latest score
        employee_latest_scores = {}
        for score in latest_scores:
            if score.employee_id not in employee_latest_scores:
                employee_latest_scores[score.employee_id] = score
        
        # Calculate team averages
        if not employee_latest_scores:
            return {}
        
        comm_scores = [score.communication_score for score in employee_latest_scores.values()]
        proc_scores = [score.process_score for score in employee_latest_scores.values()]
        comp_scores = [score.complexity_score for score in employee_latest_scores.values()]
        overall_scores = [score.overall_score for score in employee_latest_scores.values()]
        
        team_averages = {
            'communication': np.mean(comm_scores),
            'process': np.mean(proc_scores),
            'complexity': np.mean(comp_scores),
            'overall': np.mean(overall_scores)
        }
        
        # Get current employee's scores
        current_employee_score = employee_latest_scores.get(employee_id)
        if not current_employee_score:
            return {}
        
        current_scores = {
            'communication': current_employee_score.communication_score,
            'process': current_employee_score.process_score,
            'complexity': current_employee_score.complexity_score,
            'overall': current_employee_score.overall_score
        }
        
        # Calculate percentiles
        percentiles = {}
        for factor in ['communication', 'process', 'complexity', 'overall']:
            current = current_scores[factor]
            all_scores = [score.__getattribute__(f"{factor}_score") for score in employee_latest_scores.values()]
            all_scores.sort()
            
            # Find percentile
            percentile = 0
            for i, score in enumerate(all_scores):
                if current <= score:
                    percentile = (i / len(all_scores)) * 100
                    break
            else:
                percentile = 100
            
            percentiles[factor] = {
                'score': current,
                'team_average': team_averages[factor],
                'percentile': percentile,
                'team_size': len(all_scores)
            }
        
        return percentiles
    
    def create_metric_snapshot(
        self,
        db: Session,
        employee_id: int,
        date: datetime
    ) -> MetricSnapshot:
        """Create a comprehensive snapshot of all metrics for an employee"""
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
        
        gro_score = db.query(GROScore).filter(
            GROScore.employee_id == employee_id
        ).order_by(GROScore.date.desc()).first()
        
        # Create snapshot
        snapshot = MetricSnapshot(
            employee_id=employee_id,
            date=date,
            communication_metrics=comm_metrics.to_dict() if comm_metrics else {},
            process_metrics=proc_metrics.to_dict() if proc_metrics else {},
            complexity_metrics=comp_metrics.to_dict() if comp_metrics else {},
            gro_score=gro_score.to_dict() if gro_score else {}
        )
        
        db.add(snapshot)
        db.commit()
        
        return snapshot 