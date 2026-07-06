import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './JobSearch.css';

const JobSearch = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [searchParams, setSearchParams] = useState({
    keywords: '',
    location: '',
    datePosted: '',
    experienceLevel: [],
    jobType: [],
    remote: false
  });

  const fetchJobs = async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (searchParams.keywords) params.append('keywords', searchParams.keywords);
      if (searchParams.location) params.append('location', searchParams.location);
      if (searchParams.datePosted) params.append('datePosted', searchParams.datePosted);
      if (searchParams.experienceLevel.length)
        params.append('experienceLevel', searchParams.experienceLevel.join(','));
      if (searchParams.jobType.length)
        params.append('jobType', searchParams.jobType.join(','));
      if (searchParams.remote) params.append('remote', searchParams.remote.toString());

      const response = await fetch('/api/jobs/search?' + params.toString());
      if (!response.ok) {
        throw new Error('HTTP error! status: ' + response.status);
      }
      const data = await response.json();
      setJobs(data.jobs || data);
    } catch (err) {
      setError(err.message);
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchJobs();
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSearchParams(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleCheckboxChange = (e, fieldName) => {
    const { value, checked } = e.target;
    setSearchParams(prev => {
      const current = prev[fieldName] || [];
      if (checked) {
        return { ...prev, [fieldName]: [...current, value] };
      } else {
        return { ...prev, [fieldName]: current.filter(item => item !== value) };
      }
    });
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  if (loading) return <div className="loading">Loading jobs...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  const experienceLevels = ['entry', 'mid', 'senior', 'lead'];
  const jobTypes = ['full-time', 'part-time', 'contract', 'internship'];

  return (
    <div className="job-search-page">
      <h2>Find Your Next Job</h2>

      <form className="search-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="keywords">Keywords</label>
          <input
            type="text"
            id="keywords"
            name="keywords"
            value={searchParams.keywords}
            onChange={handleInputChange}
            placeholder="e.g., software engineer, react developer"
          />
        </div>

        <div className="form-group">
          <label htmlFor="location">Location</label>
          <input
            type="text"
            id="location"
            name="location"
            value={searchParams.location}
            onChange={handleInputChange}
            placeholder="e.g., New York, Remote, San Francisco"
          />
        </div>

        <div className="form-group">
          <label>Date Posted</label>
          <select
            name="datePosted"
            value={searchParams.datePosted}
            onChange={handleInputChange}
          >
            <option value="">Any Time</option>
            <option value="past week">Past Week</option>
            <option value="past month">Past Month</option>
          </select>
        </div>

        <div className="form-group">
          <label>Experience Level</label>
          <div className="checkbox-group">
            {experienceLevels.map(level => (
              <label key={level} className="checkbox-label">
                <input
                  type="checkbox"
                  name="experienceLevel"
                  value={level}
                  checked={searchParams.experienceLevel.includes(level)}
                  onChange={(e) => handleCheckboxChange(e, 'experienceLevel')}
                />
                {level.charAt(0).toUpperCase() + level.slice(1)}
              </label>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label>Job Type</label>
          <div className="checkbox-group">
            {jobTypes.map(type => (
              <label key={type} className="checkbox-label">
                <input
                  type="checkbox"
                  name="jobType"
                  value={type}
                  checked={searchParams.jobType.includes(type)}
                  onChange={(e) => handleCheckboxChange(e, 'jobType')}
                />
                {type.replace('-', ' ')}
              </label>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label>
            <input
              type="checkbox"
              name="remote"
              checked={searchParams.remote}
              onChange={handleInputChange}
            />
            Remote Only
          </label>
        </div>

        <button type="submit" className="search-btn">Search Jobs</button>
      </form>

      {jobs.length > 0 && (
        <div className="results-header">
          <h3>Found {jobs.length} jobs</h3>
        </div>
      )}

      {jobs.length === 0 && !loading && !error && (
        <div className="no-results">
          <p>No jobs found matching your criteria.</p>
          <p>Try adjusting your search filters.</p>
        </div>
      )}

      <div className="job-list">
        {jobs.map(job => (
          <div key={job.id} className="job-card">
            <div className="job-header">
              <h3>{job.title}</h3>
              <span className="job-company">{job.companyName}</span>
            </div>
            <div className="job-location">
              {job.location}
            </div>
            {job.remote && (
              <span className="job-remote">Remote</span>
            )}
            <div className="job-description">
              <p>{job.description ? job.description.substring(0, 200) : ''}</p>
            </div>
            <div className="job-actions">
              <Link to={"/job/" + job.id} className="btn-view">View Details</Link>
              <a href={job.applyUrl} target="_blank" rel="noopener noreferrer" className="btn-apply">Apply Now</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default JobSearch;
