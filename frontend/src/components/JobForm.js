import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function JobForm() {
  const [formData, setFormData] = useState({
    position_name: '',
    job_description: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await axios.post('/api/jobs', formData);
      setSuccess('Job position created successfully!');
      setFormData({ position_name: '', job_description: '' });
      
      // Redirect to jobs list after 2 seconds
      setTimeout(() => {
        navigate('/jobs');
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create job position');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="card">
        <h2 style={{ marginBottom: '30px', color: '#333' }}>Add New Job Position</h2>
        
        {error && <div className="error">{error}</div>}
        {success && <div className="success">{success}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="position_name">Position Name *</label>
            <input
              type="text"
              id="position_name"
              name="position_name"
              className="form-control"
              value={formData.position_name}
              onChange={handleChange}
              placeholder="e.g., Senior Software Engineer, Data Analyst, etc."
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="job_description">Job Description *</label>
            <textarea
              id="job_description"
              name="job_description"
              className="form-control"
              value={formData.job_description}
              onChange={handleChange}
              placeholder="Enter detailed job description including requirements, responsibilities, and qualifications..."
              required
            />
          </div>
          
          <div style={{ display: 'flex', gap: '15px', marginTop: '30px' }}>
            <button
              type="submit"
              className="btn"
              disabled={loading}
            >
              {loading ? 'Creating...' : 'Create Job Position'}
            </button>
            
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate('/')}
            >
              Back to Home
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default JobForm;
