import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import './JobDetails.css';

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchJob = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`/api/jobs/${id}`);

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        setJob(data.job || data); // Handle both possible response formats
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchJob();
    }
  }, [id]);

  if (loading) return <div className="loading">Loading job details...</div>;
  if (error) return <div className="error">Error: {error}</div>;
  if (!job) return <div className="error">Job not found</div>;

  return (
    <div className="job-details-page">
      <div className="job-header">
        <h1>{job.title}</h1>
        <div className="company-info">
          <h2>{job.companyName}</h2>
          {job.companyDetails && (
            <div className="company-details">
              <p>{job.companyDetails.description}</p>
              <p>
                {job.companyDetails.location} • {job.companyDetails.size} employees
              </p>
              {job.companyDetails.website && (
                <a href={job.companyDetails.website} target="_blank" rel="noopener noreferrer">
                  Visit Website
                </a>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="job-meta">
        <div className="meta-item">
          <span>📍 Location:</span>
          <span>{job.location}</span>
        </div>
        {job.remote && (
          <div className="meta-item">
            <span>🏠 Remote:</span>
            <span>Yes</span>
          </div>
        )}
        <div className="meta-item">
          <span>💼 Job Type:</span>
          <span>{job.jobType}</span>
        </div>
        <div className="meta-item">
          <span>📈 Experience:</span>
          <span>{job.experienceLevel}</span>
        </div>
        <div className="meta-item">
          <span>📅 Posted:</span>
          <span>
            {new Date(job.postedAt).toLocaleDateString(undefined, {
              year: 'numeric',
              month: 'short',
              day: 'numeric'
            })}
          </span>
        </div>
      </div>

      <div className="job-description">
        <h2>Job Description</h2>
        <div dangerouslySetInnerHTML={{ __html: job.description }} />
      </div>

      {job.requirements && (
        <div className="job-requirements">
          <h2>Requirements</h2>
          <ul>
            {job.requirements.split('\n')
              .filter(line => line.trim())
              .map((req, index) => (
                <li key={index}>{req.trim()}</li>
              ))}
          </ul>
        </div>
      )}

      {job.benefits && job.benefits.length > 0 && (
        <div className="job-benefits">
          <h2>Benefits</h2>
          <ul>
            {job.benefits.map((benefit, index) => (
              <li key={index}>{benefit}</li>
            ))}
          </ul>
        </div>
      )}

      {job.skills && job.skills.length > 0 && (
        <div className="job-skills">
          <h2>Required Skills</h2>
          <div className="skills-tags">
            {job.skills.map((skill, index) => (
              <span key={index} className="skill-tag">{skill}</span>
            ))}
          </div>
        </div>
      )}

      <div className="job-actions">
        <Link to="/" className="btn-back">
          ← Back to Search
        </Link>
        <a href={job.applyUrl} target="_blank" rel="noopener noreferrer" className="btn-apply">
          Apply Now
        </a>
        {/* Placeholder for messaging recruiter feature */}
        <button className="btn-message" disabled>
          Message Recruiter
        </button>
      </div>
    </div>
  );
};

export default JobDetails;