import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import JobForm from './components/JobForm';
import JobList from './components/JobList';
import ResumeUpload from './components/ResumeUpload';
import ResumeAnalysis from './components/ResumeAnalysis';

// Configure axios base URL
axios.defaults.baseURL = 'http://localhost:5000';

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <div className="container">
            <h1>MatchLoop AI</h1>
            <p style={{ textAlign: 'center', color: '#64748b', marginTop: '10px', fontSize: '1.1rem' }}>
              Intelligent Resume-Job Matching Platform
            </p>
          </div>
        </nav>
        
        <div className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/add-job" element={<JobForm />} />
            <Route path="/jobs" element={<JobList />} />
            <Route path="/upload-resume" element={<ResumeUpload />} />
            <Route path="/analyze" element={<ResumeAnalysis />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

function Home() {
  const navigate = useNavigate();

  return (
    <div>
      <div className="card">

        
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Welcome to MatchLoop AI</h1>
          <p className="hero-subtitle">
            Transform your hiring process with AI-powered resume analysis and intelligent job matching
          </p>
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">95%</span>
              <span className="stat-label">Accuracy Rate</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">10x</span>
              <span className="stat-label">Faster Screening</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">AI</span>
              <span className="stat-label">Powered Analysis</span>
            </div>
          </div>
        </div>
      </div>

      <div className="features-grid">
        <div className="feature-card" onClick={() => navigate('/add-job')}>
          <div className="feature-icon">🎯</div>
          <h3>Add Job Position</h3>
          <p>Create detailed job descriptions with specific requirements and qualifications</p>
        </div>
        
        <div className="feature-card" onClick={() => navigate('/jobs')}>
          <div className="feature-icon">📋</div>
          <h3>Manage Jobs</h3>
          <p>View and organize all your job positions in one centralized location</p>
        </div>
        
        <div className="feature-card" onClick={() => navigate('/upload-resume')}>
          <div className="feature-icon">📄</div>
          <h3>Upload Resume</h3>
          <p>Upload resumes in PDF, DOCX, or DOC format with intelligent text extraction</p>
        </div>
        
        <div className="feature-card" onClick={() => navigate('/analyze')}>
          <div className="feature-icon">🔍</div>
          <h3>AI Analysis</h3>
          <p>Get comprehensive compatibility scores and detailed insights powered by AI</p>
        </div>
      </div>

      <div className="cta-section">
        <h2>Ready to Transform Your Hiring?</h2>
        <p>Start by adding your first job position or uploading a resume to see MatchLoop AI in action</p>
        <div className="cta-buttons">
          <button className="btn btn-primary" onClick={() => navigate('/add-job')}>
            Get Started
          </button>
          <button className="btn btn-secondary" onClick={() => navigate('/analyze')}>
            Try Demo
          </button>
        </div>
      </div>
      </div>
    </div>
  );
}

export default App;
