import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard/Dashboard';
import EmployeeProfile from './pages/EmployeeProfile/EmployeeProfile';

function App() {
  return (
    <Router>
      <div style={{ 
        padding: '20px', 
        fontFamily: 'Arial, sans-serif',
        backgroundColor: '#f9fafb',
        minHeight: '100vh'
      }}>
        {/* Navigation Header */}
        <nav style={{ 
          backgroundColor: 'white', 
          padding: '20px', 
          borderRadius: '12px', 
          boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
          marginBottom: '30px'
        }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            maxWidth: '1200px',
            margin: '0 auto'
          }}>
            <h1 style={{ 
              color: '#2563eb', 
              fontSize: '2rem',
              margin: 0
            }}>
              🚀 GRO Matrix
            </h1>
            <div style={{ display: 'flex', gap: '20px' }}>
              <Link to="/" style={{ 
                color: '#6b7280', 
                textDecoration: 'none',
                padding: '10px 16px',
                borderRadius: '8px',
                transition: 'all 0.2s'
              }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f3f4f6'} 
                 onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>
                Dashboard
              </Link>
              <Link to="/employee/1" style={{ 
                color: '#6b7280', 
                textDecoration: 'none',
                padding: '10px 16px',
                borderRadius: '8px',
                transition: 'all 0.2s'
              }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f3f4f6'} 
                 onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>
                My Profile
              </Link>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/employee/:id" element={<EmployeeProfile />} />
          </Routes>
        </div>

        {/* Footer */}
        <div style={{ 
          textAlign: 'center',
          marginTop: '50px',
          padding: '20px',
          color: '#9ca3af',
          fontSize: '0.9rem'
        }}>
          <p style={{ margin: '5px 0' }}>
            Backend API: <a href="http://localhost:8000" style={{ color: '#3b82f6', textDecoration: 'none' }}>http://localhost:8000</a>
          </p>
          <p style={{ margin: '5px 0' }}>
            API Documentation: <a href="http://localhost:8000/docs" style={{ color: '#3b82f6', textDecoration: 'none' }}>http://localhost:8000/docs</a>
          </p>
        </div>
      </div>
    </Router>
  );
}

export default App; 