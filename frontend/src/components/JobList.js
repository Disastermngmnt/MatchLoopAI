import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function JobList() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const response = await axios.get('/api/jobs');
      setJobs(response.data.jobs);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch jobs');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="card">
        <div className="loading">Loading jobs...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <h2 style={{ color: '#333' }}>Job Positions</h2>
          <button className="btn" onClick={() => navigate('/add-job')}>
            Add New Job
          </button>
        </div>
        
        {error && <div className="error">{error}</div>}
        
        {jobs.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
            <h3>No job positions found</h3>
            <p>Start by adding your first job position!</p>
            <button className="btn" onClick={() => navigate('/add-job')} style={{ marginTop: '20px' }}>
              Add Job Position
            </button>
          </div>
        ) : (
          <div className="job-list">
            {jobs.map((job) => (
              <div key={job.id} className="job-item">
                <h3 className="job-title">{job.position_name}</h3>
                <p className="job-description">
                  {job.job_description.length > 200 
                    ? `${job.job_description.substring(0, 200)}...` 
                    : job.job_description
                  }
                </p>
                <p className="job-meta">Created: {formatDate(job.created_at)}</p>
                <div style={{ marginTop: '15px' }}>
                  <button 
                    className="btn btn-success"
                    onClick={() => navigate('/analyze', { state: { selectedJob: job } })}
                  >
                    Analyze Resume for This Job
                  </button>
                </div>
              </div>
            ))}
          </div>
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

export default JobList;
