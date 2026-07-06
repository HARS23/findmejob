import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Profile.css';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    resumeUrl: '',
    skills: '',
    experience: '',
    education: ''
  });
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      setLoading(true);
      setError(null);
      try {
        // Try to get current user from session or auth
        // For now, we'll fetch first user or create a placeholder
        const response = await fetch('/api/users');

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        // Assuming API returns { users: [...] } or just [...]
        const users = data.users || data;
        if (users && users.length > 0) {
          setUser(users[0]); // Take first user for now
          setFormData({
            name: users[0].name || '',
            email: users[0].email || '',
            resumeUrl: users[0].resumeUrl || '',
            skills: users[0].skills || '',
            experience: users[0].experience || '',
            education: users[0].education || ''
          });
        } else {
          // No user found, show empty form
          setUser(null);
        }
      } catch (err) {
        setError(err.message);
        // Even if error, allow form to be filled for new user
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // In a real app, this would be POST /api/users or PUT /api/users/:id
      // For now, we'll simulate saving
      alert('Profile saved successfully! (This is a demo - not actually saved to backend)');
      setIsEditing(false);
    } catch (err) {
      setError('Failed to save profile: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading profile...</div>;

  return (
    <div className="profile-page">
      <div className="profile-header">
        <h1>My Profile</h1>
        <p>Manage your personal information and resume</p>
      </div>

      {user ? (
        <div className="profile-view">
          <div className="profile-card">
            <div className="profile-info">
              <h2>{user.name}</h2>
              <p className="profile-email">{user.email}</p>
              {user.resumeUrl && (
                <a href={user.resumeUrl} target="_blank" rel="noopener noreferrer" className="resume-link">
                  View Resume
                </a>
              )}
            </div>

            <div className="profile-stats">
              <div className="stat">
                <h3>Skills</h3>
                <p>{user.skills || 'Not specified'}</p>
              </div>
              <div className="stat">
                <h3>Experience</h3>
                <p>{user.experience || 'Not specified'}</p>
              </div>
              <div className="stat">
                <h3>Education</h3>
                <p>{user.education || 'Not specified'}</p>
              </div>
            </div>

            <div className="profile-actions">
              <button onClick={() => setIsEditing(true)} className="btn-edit">
                Edit Profile
              </button>
              <Link to="/applications" className="btn-applications">
                View My Applications
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <div className="profile-form">
          <h2>{isEditing ? 'Edit Profile' : 'Create Profile'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="resumeUrl">Resume URL (LinkedIn, PDF, etc.)</label>
              <input
                type="url"
                id="resumeUrl"
                name="resumeUrl"
                value={formData.resumeUrl}
                onChange={handleChange}
                placeholder="https://linkedin.com/in/yourprofile or link to PDF"
              />
            </div>

            <div className="form-group">
              <label>Skills</label>
              <textarea
                id="skills"
                name="skills"
                value={formData.skills}
                onChange={handleChange}
                placeholder="List your skills (comma separated or line by line)"
                rows={3}
              />
            </div>

            <div className="form-group">
              <label>Work Experience</label>
              <textarea
                id="experience"
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                placeholder="Describe your work experience"
                rows={4}
              />
            </div>

            <div className="form-group">
              <label>Education</label>
              <textarea
                id="education"
                name="education"
                value={formData.education}
                onChange={handleChange}
                placeholder="Your educational background"
                rows={3}
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-save" disabled={loading}>
                {loading ? 'Saving...' : 'Save Profile'}
              </button>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="btn-cancel"
                disabled={!isEditing}
              >
                Cancel
              </button>
            </div>
          </form>

          {error && <div className="error">{error}</div>}
        </div>
      )}
    </div>
  );
};

export default Profile;