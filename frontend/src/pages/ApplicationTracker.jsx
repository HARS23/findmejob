import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './ApplicationTracker.css';

const ApplicationTracker = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all'); // all, applied, interview, offer, rejected
  const navigate = useNavigate();

  useEffect(() => {
    const fetchApplications = async () => {
      setLoading(true);
      setError(null);
      try {
        // In a real app, this would fetch applications for the current user
        // For now, we'll use a placeholder endpoint or simulate
        const response = await fetch('/api/applications'); // This endpoint would need to be created in backend

        if (!response.ok) {
          // If applications endpoint doesn't exist yet, simulate with empty array
          // In reality, you'd want to create this endpoint in the backend
          setApplications([]);
          setLoading(false);
          return;
        }

        const data = await response.json();
        setApplications(data.applications || data); // Handle both formats
      } catch (err) {
        // If API endpoint doesn't exist, show empty state with message
        console.log('Applications API not available yet:', err.message);
        setApplications([]);
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

  // Filter applications based on status
  const filteredApplications = applications.filter(app => {
    if (filterStatus === 'all') return true;
    return app.status === filterStatus;
  });

  const handleStatusChange = (e) => {
    setFilterStatus(e.target.value);
  };

  // Placeholder function for updating application status
  const updateApplicationStatus = async (appId, newStatus) => {
    try {
      // In a real app: await fetch(`/api/applications/${appId}`, {
      //   method: 'PATCH',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ status: newStatus })
      // });

      // For now, simulate update
      setApplications(prev =>
        prev.map(app =>
          app.id === appId ? { ...app, status: newStatus } : app
        )
      );

      alert(`Application status updated to ${newStatus}`);
    } catch (err) {
      alert('Failed to update application status');
    }
  };

  if (loading) return <div className="loading">Loading applications...</div>;

  return (
    <div className="application-tracker-page">
      <div className="tracker-header">
        <h1>My Applications</h1>
        <p>Track your job application progress</p>
        <Link to="/" className="btn-new-search">
          ← Search for Jobs
        </Link>
      </div>

      {/* Filter Controls */}
      <div className="filter-controls">
        <label htmlFor="status-filter">Filter by status:</label>
        <select
          id="status-filter"
          value={filterStatus}
          onChange={handleStatusChange}
        >
          <option value="all">All Applications</option>
          <option value="applied">Applied</option>
          <option value="interview">Interview</option>
          <option value="offer">Offer Received</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      {/* Applications List */}
      {filteredApplications.length === 0 && (
        <div className="empty-state">
          <h3>No applications yet</h3>
          <p>Start by searching for jobs and applying!</p>
          <Link to="/" className="btn-search-jobs">
            Find Jobs to Apply For
          </Link>
        </div>
      )}

      {filteredApplications.length > 0 && (
        <div className="applications-list">
          <div className="applications-header">
            <h3>Applications ({filteredApplications.length})</h3>
            <div className="stats-summary">
              <span className="stat-item">
                {filteredApplications.filter(a => a.status === 'offer').length} Offers
              </span>
              <span className="stat-item">
                {filteredApplications.filter(a => a.status === 'interview').length} Interviews
              </span>
              <span className="stat-item">
                {filteredApplications.filter(a => a.status === 'applied').length} Applied
              </span>
              <span className="stat-item">
                {filteredApplications.filter(a => a.status === 'rejected').length} Rejected
              </span>
            </div>
          </div>

          {filteredApplications.map(application => (
            <div key={application.id} className="application-card">
              <div className="application-header">
                <h3>{application.jobTitle}</h3>
                <div className="company-info">
                  <p>{application.companyName}</p>
                  <span className={`app-status ${application.status}`}>
                    {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
                  </span>
                </div>
              </div>

              <div className="application-details">
                <p><strong>Applied:</strong> {new Date(application.appliedAt).toLocaleDateString()}</p>
                {application.updatedAt && application.updatedAt !== application.appliedAt && (
                  <p><strong>Updated:</strong> {new Date(application.updatedAt).toLocaleDateString()}</p>
                )}
                <p><strong>Location:</strong> {application.location}</p>
                <p><strong>Position:</strong> {application.jobTitle}</p>
              </div>

              <div className="application-actions">
                {/* Link to job details if we have the job ID */}
                {application.jobId && (
                  <Link to={`/job/${application.jobId}`} className="btn-view-job">
                    View Job Details
                  </Link>
                )}

                <select
                  value={application.status}
                  onChange={(e) => updateApplicationStatus(application.id, e.target.value)}
                  disabled={application.status === 'offer' || application.status === 'rejected'}
                >
                  <option value="applied">Applied</option>
                  <option value="interview">Interview</option>
                  <option value="offer">Offer Received</option>
                  <option value="rejected">Rejected</option>
                </select>

                <button className="btn-notes" onClick={() => alert('Notes feature coming soon')}>
                  Add Notes
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ApplicationTracker;