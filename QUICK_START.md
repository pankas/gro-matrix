# 🚀 GRO Matrix Quick Start Guide

Get up and running with GRO Matrix in under 10 minutes!

## Prerequisites

- Python 3.8+
- Node.js 16+
- PostgreSQL 12+ (or Docker)
- Git

## Option 1: Quick Setup with Docker (Recommended)

### 1. Clone and Setup
```bash
git clone <your-repo-url>
cd gro-matrix
```

### 2. Start Services
```bash
docker-compose up -d
```

### 3. Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs

That's it! 🎉

## Option 2: Manual Setup

### 1. Backend Setup
```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp env.example .env
# Edit .env with your settings

# Start backend
python -m uvicorn app.main:app --reload
```

### 2. Frontend Setup
```bash
cd frontend

# Install dependencies
npm install

# Start frontend
npm start
```

### 3. Database Setup
```sql
-- Connect to PostgreSQL
psql -U postgres

-- Create database
CREATE DATABASE gro_matrix;

-- Exit
\q
```

## First Steps

### 1. Configure Integrations
Edit `backend/.env`:
```env
GITHUB_API_TOKEN=your_github_token
JIRA_API_TOKEN=your_jira_token
JIRA_SERVER_URL=https://your-domain.atlassian.net
```

### 2. Add Sample Data
Visit http://localhost:8000/docs to see the interactive API documentation.

### 3. Explore the Dashboard
Navigate to http://localhost:3000 to see your GRO Matrix dashboard.

## What You'll See

- **Dashboard**: Overview of team performance
- **Employee Profiles**: Individual GRO scores and insights
- **Team Analytics**: Performance comparisons and bottlenecks
- **Real-time Metrics**: Live data from your integrations

## Troubleshooting

### Common Issues

**Port already in use:**
```bash
# Find and kill process using port 8000
lsof -ti:8000 | xargs kill -9
```

**Database connection error:**
```bash
# Check if PostgreSQL is running
sudo systemctl status postgresql
```

**Frontend build errors:**
```bash
# Clear node modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Getting Help

- Check the logs: `docker-compose logs -f`
- API documentation: http://localhost:8000/docs
- Project structure: See `PROJECT_STRUCTURE.md`

## Next Steps

1. **Customize Metrics**: Adjust GRO weights in `backend/.env`
2. **Add Team Members**: Use the API to create employee profiles
3. **Configure Webhooks**: Set up real-time data collection
4. **Customize Insights**: Modify the GRO engine logic

## Development Tips

- **Hot Reload**: Both frontend and backend support hot reloading
- **API Testing**: Use the interactive docs at `/docs`
- **Database**: Tables are auto-created on first run
- **Logs**: Check console output for detailed error messages

## Production Deployment

For production deployment, see the main `README.md` for detailed instructions on:
- Environment configuration
- Security settings
- Scaling considerations
- Monitoring and logging

---

**Need help?** Check the main documentation or open an issue in the repository. 