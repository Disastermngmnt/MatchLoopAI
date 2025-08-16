import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';

function ResumeAnalysis() {
  const [jobs, setJobs] = useState([]);
  const [selectedJobId, setSelectedJobId] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [jobsLoading, setJobsLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    fetchJobs();
    // Check if a job was pre-selected from navigation
    if (location.state?.selectedJob) {
      setSelectedJobId(location.state.selectedJob.id.toString());
    }
  }, [location.state]);

  const fetchJobs = async () => {
    try {
      const response = await axios.get('/api/jobs');
      setJobs(response.data.jobs);
    } catch (err) {
      setError('Failed to fetch jobs. Please try again.');
    } finally {
      setJobsLoading(false);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedJobId) {
      setError('Please select a job position to analyze against.');
      return;
    }

    setLoading(true);
    setError('');
    setAnalysis(null);

    try {
      const response = await axios.post('/api/analyze-resume', {
        job_id: parseInt(selectedJobId)
      });
      
      setAnalysis(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to analyze resume. Please make sure you have uploaded a resume first.');
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return '#3b82f6';
    if (score >= 60) return '#8b5cf6';
    if (score >= 40) return '#f59e0b';
    return '#ef4444';
  };

  const getScoreMessage = (score) => {
    if (score >= 80) return 'Excellent Match!';
    if (score >= 60) return 'Good Match';
    if (score >= 40) return 'Fair Match';
    return 'Poor Match';
  };

  if (jobsLoading) {
    return (
      <div className="card">
        <div className="loading">Loading jobs...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="card">
        <h2 style={{ marginBottom: '30px', color: '#333' }}>Resume Analysis</h2>
        
        {error && <div className="error">{error}</div>}
        
        {jobs.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
            <h3>No job positions found</h3>
            <p>You need to add job positions before analyzing resumes.</p>
            <button className="btn" onClick={() => navigate('/add-job')} style={{ marginTop: '20px' }}>
              Add Job Position
            </button>
          </div>
        ) : (
          <>
                         <div className="form-group">
               <label htmlFor="jobSelect">Select Job Position to Analyze Against:</label>
               <select
                 id="jobSelect"
                 className="form-control"
                 value={selectedJobId}
                 onChange={(e) => setSelectedJobId(e.target.value)}
               >
                 <option value="">-- Select a job position --</option>
                 {jobs.map((job) => (
                   <option key={job.id} value={job.id}>
                     {job.position_name}
                   </option>
                 ))}
               </select>
             </div>

             <div className="form-group" style={{ marginTop: '20px' }}>
               <label>Current Resume:</label>
               <div style={{ 
                 padding: '15px', 
                 background: 'rgba(255, 255, 255, 0.05)', 
                 borderRadius: '12px', 
                 border: '1px solid rgba(255, 255, 255, 0.1)',
                 display: 'flex',
                 alignItems: 'center',
                 gap: '15px'
               }}>
                 <span style={{ fontSize: '1.5rem' }}>📄</span>
                 <div>
                   <div style={{ fontWeight: '600', color: '#f8fafc' }}>resume_1</div>
                   <div style={{ fontSize: '0.9rem', color: '#94a3b8' }}>
                     Stored in: backend/resumeupload/ folder
                   </div>
                 </div>
               </div>
               <div style={{ marginTop: '10px', fontSize: '0.9rem', color: '#94a3b8' }}>
                 💡 <strong>Note:</strong> Only one resume can be stored at a time. Uploading a new resume will replace the existing one.
               </div>
             </div>
            
            <div style={{ display: 'flex', gap: '15px', marginTop: '20px' }}>
              <button
                className="btn"
                onClick={handleAnalyze}
                disabled={!selectedJobId || loading}
              >
                {loading ? 'Analyzing...' : 'Analyze Resume'}
              </button>
              
              <button
                className="btn btn-secondary"
                onClick={() => navigate('/upload-resume')}
              >
                Upload New Resume
              </button>
            </div>
            
            {analysis && (
              <div className="analysis-result">
                <h3 style={{ textAlign: 'center', marginBottom: '20px' }}>
                  Analysis Results for: {analysis.job_position}
                </h3>
                
                <div className="score-circle" style={{ 
                  background: `linear-gradient(135deg, ${getScoreColor(analysis.analysis.compatibility_score)} 0%, ${getScoreColor(analysis.analysis.compatibility_score)} 80%)` 
                }}>
                  {analysis.analysis.compatibility_score}%
                </div>
                
                <h4 style={{ textAlign: 'center', marginBottom: '10px' }}>
                  {getScoreMessage(analysis.analysis.compatibility_score)}
                </h4>
                
                {analysis.analysis.strengths && analysis.analysis.strengths.length > 0 && (
                  <div className="strengths">
                    <h4>✅ Strengths</h4>
                    <ul>
                      {analysis.analysis.strengths.map((strength, index) => (
                        <li key={index}>{strength}</li>
                      ))}
                    </ul>
                  </div>
                )}
                
                {analysis.analysis.weaknesses && analysis.analysis.weaknesses.length > 0 && (
                  <div className="weaknesses">
                    <h4>⚠️ Areas for Improvement</h4>
                    <ul>
                      {analysis.analysis.weaknesses.map((weakness, index) => (
                        <li key={index}>{weakness}</li>
                      ))}
                    </ul>
                  </div>
                )}
                
                {analysis.analysis.analysis && (
                  <div style={{ marginTop: '20px' }}>
                    <h4>📊 Detailed Analysis</h4>
                    <p style={{ lineHeight: '1.6' }}>{analysis.analysis.analysis}</p>
                  </div>
                )}
                
                <div style={{ marginTop: '30px', padding: '25px', background: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                  <h4 style={{ marginBottom: '15px', color: '#1e293b' }}>📄 Resume Information</h4>
                  <div style={{ marginBottom: '15px', padding: '12px', background: '#ffffff', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                    <strong style={{ color: '#3b82f6' }}>File:</strong> {analysis.resume_filename || 'resume_1'}
                  </div>
                  <h5 style={{ marginBottom: '10px', color: '#475569' }}>Resume Preview (First 500 characters):</h5>
                  <div style={{ padding: '15px', background: '#ffffff', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                    <p style={{ lineHeight: '1.6', fontSize: '0.9rem', color: '#64748b', margin: 0 }}>
                      {analysis.resume_text}
                    </p>
                  </div>
                  {analysis.resume_full_text && analysis.resume_full_text.length > 500 && (
                    <div style={{ marginTop: '15px' }}>
                      <button 
                        className="btn btn-secondary" 
                        style={{ fontSize: '0.9rem', padding: '8px 16px' }}
                        onClick={() => {
                          const fullText = analysis.resume_full_text;
                          const blob = new Blob([fullText], { type: 'text/plain' });
                          const url = URL.createObjectURL(blob);
                          const a = document.createElement('a');
                          a.href = url;
                          a.download = 'resume_full_text.txt';
                          a.click();
                          URL.revokeObjectURL(url);
                        }}
                      >
                        Download Full Resume Text
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </>
        )}
        
        <div style={{ marginTop: '30px', textAlign: 'center' }}>
          <button className="btn btn-secondary" onClick={() => navigate('/')}>
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}

export default ResumeAnalysis;
