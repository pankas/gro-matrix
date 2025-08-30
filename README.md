# GRO Matrix - Growth and Development Tool

A comprehensive, data-driven performance management tool that moves beyond subjective annual reviews to continuous, objective metrics for professional growth.

## 🎯 What is GRO Matrix?

GRO Matrix visualizes employee performance as a point within a 3D matrix, with each axis representing key growth factors:

- **X-Axis: Communication Effectiveness** - Measures effective and context-appropriate communication
- **Y-Axis: Process Adherence Frequency** - Tracks DevOps/Agile workflow consistency  
- **Z-Axis: Task Complexity & Impact** - Gauges work type, complexity, and business impact

## 🏗️ Architecture

### Backend (Python FastAPI)
- **Data Connectors**: GitHub, Jira, Slack, Email APIs
- **Metrics Engine**: Calculates GRO scores and insights
- **Database**: PostgreSQL for time-series metric storage
- **API**: RESTful endpoints for data access

### Frontend (React + TypeScript)
- **Individual Dashboard**: Personal GRO score and trends
- **Team View**: Aggregate team performance insights
- **Visualizations**: 3D matrix, charts, and trend analysis
- **Action Items**: AI-generated growth suggestions

## 🚀 Getting Started

### Prerequisites
- Python 3.8+
- Node.js 16+
- PostgreSQL 12+
- Docker (optional)

### Quick Start
```bash
# Clone and setup
git clone <repository>
cd gro-matrix

# Backend setup
cd backend
pip install -r requirements.txt
python -m uvicorn main:app --reload

# Frontend setup  
cd ../frontend
npm install
npm start

# Database setup
cd ../backend
python scripts/setup_db.py
```

## 📊 Key Features

- **Real-time Metrics**: Continuous data collection from multiple sources
- **GRO Score Calculation**: Weighted aggregate of three core factors
- **Trend Analysis**: Historical performance tracking over time
- **Actionable Insights**: AI-generated growth recommendations
- **Team Analytics**: Identify bottlenecks and improvement areas
- **Privacy-First**: Transparent data collection with employee consent

## 🔧 Configuration

The tool integrates with:
- **GitHub/GitLab**: Code quality and process adherence
- **Jira/Linear**: Task complexity and workflow tracking
- **Slack/Teams**: Communication effectiveness
- **Email Systems**: Professional communication patterns
- **Calendar APIs**: Meeting efficiency and collaboration

## 📈 Metrics Explained

### Communication Effectiveness
- Signal-to-noise ratio
- Message clarity and context appropriateness
- Meeting efficiency and outcomes

### Process Adherence
- PR quality and review cycle time
- CI/CD pipeline success rates
- Deployment frequency (DORA metrics)

### Task Complexity
- Story points and ticket types
- Initiative vs. reactive work ratio
- Business impact correlation

## 🤝 Contributing

This is an open-source project focused on improving workplace performance management. Contributions are welcome!

## 📄 License

MIT License - see LICENSE file for details

## 🆘 Support

For questions or issues, please open a GitHub issue or contact the development team. 