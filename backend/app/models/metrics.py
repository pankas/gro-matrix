from sqlalchemy import Column, Integer, ForeignKey, Float, DateTime, Text, JSON, String, Boolean
from sqlalchemy.orm import relationship
from .base import Base

class CommunicationMetrics(Base):
    """Communication effectiveness metrics"""
    
    __tablename__ = "communication_metrics"
    
    employee_id = Column(Integer, ForeignKey("employees.id"), nullable=False)
    date = Column(DateTime, nullable=False)
    
    # Core metrics
    signal_to_noise_ratio = Column(Float, nullable=False)  # 0-1 scale
    message_clarity_score = Column(Float, nullable=False)  # 0-100 scale
    context_appropriateness = Column(Float, nullable=False)  # 0-100 scale
    meeting_efficiency = Column(Float, nullable=False)  # 0-100 scale
    
    # Raw data for calculations
    total_messages = Column(Integer, default=0)
    project_channel_messages = Column(Integer, default=0)
    positive_reactions = Column(Integer, default=0)
    meetings_organized = Column(Integer, default=0)
    meetings_with_agenda = Column(Integer, default=0)
    
    # Detailed breakdown
    slack_messages = Column(Integer, default=0)
    email_count = Column(Integer, default=0)
    jira_comments = Column(Integer, default=0)
    
    # Relationships
    employee = relationship("Employee", back_populates="communication_metrics")
    
    def calculate_overall_score(self) -> float:
        """Calculate overall communication score (0-100)"""
        weights = {
            'signal_to_noise': 0.3,
            'clarity': 0.25,
            'context': 0.25,
            'meetings': 0.2
        }
        
        return (
            self.signal_to_noise_ratio * 100 * weights['signal_to_noise'] +
            self.message_clarity_score * weights['clarity'] +
            self.context_appropriateness * weights['context'] +
            self.meeting_efficiency * weights['meetings']
        )

class ProcessMetrics(Base):
    """Process adherence and workflow metrics"""
    
    __tablename__ = "process_metrics"
    
    employee_id = Column(Integer, ForeignKey("employees.id"), nullable=False)
    date = Column(DateTime, nullable=False)
    
    # PR metrics
    pr_count = Column(Integer, default=0)
    prs_with_tickets = Column(Integer, default=0)
    prs_with_descriptions = Column(Integer, default=0)
    avg_pr_size = Column(Float, default=0.0)
    avg_review_cycle_time = Column(Float, default=0.0)  # in hours
    
    # CI/CD metrics
    build_success_rate = Column(Float, default=0.0)  # 0-1 scale
    deployment_frequency = Column(Float, default=0.0)  # deployments per week
    failed_builds = Column(Integer, default=0)
    
    # Code quality
    code_review_participation = Column(Float, default=0.0)  # 0-1 scale
    documentation_updates = Column(Integer, default=0)
    
    # Relationships
    employee = relationship("Employee", back_populates="process_metrics")
    
    def calculate_overall_score(self) -> float:
        """Calculate overall process adherence score (0-100)"""
        weights = {
            'pr_quality': 0.4,
            'ci_cd': 0.3,
            'code_quality': 0.3
        }
        
        pr_quality = (
            (self.prs_with_tickets / max(self.pr_count, 1)) * 0.5 +
            (self.prs_with_descriptions / max(self.pr_count, 1)) * 0.5
        ) * 100
        
        ci_cd = self.build_success_rate * 100
        
        code_quality = (
            self.code_review_participation * 0.7 +
            min(self.documentation_updates / 10, 1.0) * 0.3
        ) * 100
        
        return (
            pr_quality * weights['pr_quality'] +
            ci_cd * weights['ci_cd'] +
            code_quality * weights['code_quality']
        )

class ComplexityMetrics(Base):
    """Task complexity and impact metrics"""
    
    __tablename__ = "complexity_metrics"
    
    employee_id = Column(Integer, ForeignKey("employees.id"), nullable=False)
    date = Column(DateTime, nullable=False)
    
    # Task complexity
    total_tickets = Column(Integer, default=0)
    avg_story_points = Column(Float, default=0.0)
    high_priority_tickets = Column(Integer, default=0)
    feature_tickets = Column(Integer, default=0)
    bug_tickets = Column(Integer, default=0)
    refactor_tickets = Column(Integer, default=0)
    
    # Initiative metrics
    tickets_created = Column(Integer, default=0)
    tickets_assigned = Column(Integer, default=0)
    initiative_ratio = Column(Float, default=0.0)  # created/assigned
    
    # Impact metrics
    business_impact_score = Column(Float, default=0.0)  # 0-100 scale
    cross_team_collaboration = Column(Integer, default=0)
    
    # Blocking metrics
    times_blocked = Column(Integer, default=0)
    times_unblocking_others = Column(Integer, default=0)
    
    # Relationships
    employee = relationship("Employee", back_populates="complexity_metrics")
    
    def calculate_overall_score(self) -> float:
        """Calculate overall complexity/impact score (0-100)"""
        weights = {
            'complexity': 0.4,
            'initiative': 0.3,
            'impact': 0.3
        }
        
        # Complexity score based on story points and ticket types
        complexity = min(self.avg_story_points / 8.0, 1.0) * 100  # Normalize to 8 story points
        
        # Initiative score
        initiative = min(self.initiative_ratio, 1.0) * 100
        
        # Impact score
        impact = (
            self.business_impact_score * 0.7 +
            min(self.cross_team_collaboration / 5, 1.0) * 30
        )
        
        return (
            complexity * weights['complexity'] +
            initiative * weights['initiative'] +
            impact * weights['impact']
        )

class GROScore(Base):
    """Aggregated GRO score combining all three factors"""
    
    __tablename__ = "gro_scores"
    
    employee_id = Column(Integer, ForeignKey("employees.id"), nullable=False)
    date = Column(DateTime, nullable=False)
    
    # Individual factor scores
    communication_score = Column(Float, nullable=False)  # 0-100
    process_score = Column(Float, nullable=False)  # 0-100
    complexity_score = Column(Float, nullable=False)  # 0-100
    
    # Overall GRO score
    overall_score = Column(Float, nullable=False)  # 0-100
    
    # Trend indicators
    communication_trend = Column(String, nullable=True)  # "improving", "declining", "stable"
    process_trend = Column(String, nullable=True)
    complexity_trend = Column(String, nullable=True)
    overall_trend = Column(String, nullable=True)
    
    # Insights and recommendations
    insights = Column(JSON, nullable=True)  # AI-generated insights
    action_items = Column(JSON, nullable=True)  # Suggested next steps
    
    # Relationships
    employee = relationship("Employee", back_populates="gro_scores")
    
    def __repr__(self) -> str:
        return f"<GROScore(employee_id={self.employee_id}, score={self.overall_score}, date={self.date})>"

class MetricSnapshot(Base):
    """Historical snapshot of all metrics for an employee"""
    
    __tablename__ = "metric_snapshots"
    
    employee_id = Column(Integer, ForeignKey("employees.id"), nullable=False)
    date = Column(DateTime, nullable=False)
    
    # All metrics in one place for easy querying
    communication_metrics = Column(JSON, nullable=False)
    process_metrics = Column(JSON, nullable=False)
    complexity_metrics = Column(JSON, nullable=False)
    gro_score = Column(JSON, nullable=False)
    
    # Relationships
    employee = relationship("Employee")
    
    def __repr__(self) -> str:
        return f"<MetricSnapshot(employee_id={self.employee_id}, date={self.date})>" 