import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function ResumeUpload() {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef();
  const navigate = useNavigate();

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFile = (selectedFile) => {
    const allowedTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/msword'];
    const maxSize = 16 * 1024 * 1024; // 16MB
    
    if (!allowedTypes.includes(selectedFile.type)) {
      setError('Invalid file type. Please upload a PDF or Word document.');
      return;
    }
    
    if (selectedFile.size > maxSize) {
      setError('File size too large. Please upload a file smaller than 16MB.');
      return;
    }
    
    setFile(selectedFile);
    setError('');
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setError('Please select a file to upload.');
      return;
    }

    setUploading(true);
    setError('');
    setSuccess('');

    const formData = new FormData();
    formData.append('resume', file);

    try {
      const response = await axios.post('/api/upload-resume', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      setSuccess('Resume uploaded successfully! You can now analyze it against job positions.');
      setFile(null);
      
      // Redirect to analyze page after 2 seconds
      setTimeout(() => {
        navigate('/analyze');
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to upload resume');
    } finally {
      setUploading(false);
    }
  };

  const removeFile = () => {
    setFile(null);
    setError('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div>
      <div className="card">
        <h2 style={{ marginBottom: '30px', color: '#333' }}>Upload Resume</h2>
        
        {error && <div className="error">{error}</div>}
        {success && <div className="success">{success}</div>}
        
        <div className="upload-area"
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className={`upload-area ${dragActive ? 'dragover' : ''}`}
          onClick={() => fileInputRef.current?.click()}
        >
          <div className="upload-icon">📄</div>
          <h3>Drop your resume here or click to browse</h3>
          <p style={{ color: '#666', marginTop: '10px' }}>
            Supports PDF, DOCX, and DOC files (max 16MB)
          </p>
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.docx,.doc"
            onChange={handleFileInput}
            style={{ display: 'none' }}
          />
        </div>
        
        {file && (
          <div className="card" style={{ marginTop: '20px', background: '#f8f9fa' }}>
            <h4 style={{ color: '#333', marginBottom: '15px' }}>Selected File:</h4>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <p style={{ fontWeight: '600', color: '#333' }}>{file.name}</p>
                <p style={{ color: '#666', fontSize: '0.9rem' }}>
                  Size: {(file.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
              <button className="btn btn-secondary" onClick={removeFile}>
                Remove
              </button>
            </div>
          </div>
        )}
        
        <div style={{ display: 'flex', gap: '15px', marginTop: '30px' }}>
          <button
            className="btn"
            onClick={handleUpload}
            disabled={!file || uploading}
          >
            {uploading ? 'Uploading...' : 'Upload Resume'}
          </button>
          
          <button
            className="btn btn-secondary"
            onClick={() => navigate('/')}
          >
            Back to Home
          </button>
        </div>
        
        <div style={{ marginTop: '30px', padding: '20px', background: '#f8f9fa', borderRadius: '10px' }}>
          <h4 style={{ color: '#333', marginBottom: '15px' }}>📋 Instructions:</h4>
          <ol style={{ color: '#666', lineHeight: '1.6' }}>
            <li>Upload your resume in PDF, DOCX, or DOC format</li>
            <li>File will be renamed to "resume_1" and stored in the system</li>
            <li>After upload, you can analyze your resume against any job position</li>
            <li>Get AI-powered compatibility score and detailed analysis</li>
          </ol>
        </div>
      </div>
    </div>
  );
}

export default ResumeUpload;
