const db = require('../models/db');
const jobScrapingService = require('../services/jobScrapingService');

class JobController {
  // Search for jobs from LinkedIn
  async searchJobs(req, res) {
    try {
      const { keywords, location, datePosted, experienceLevel, jobType, remote, limit } = req.query;

      // Build filters object based on provided query parameters
      const filters = {};
      if (keywords) filters.keywords = keywords;
      if (location) filters.location = location;
      if (datePosted) filters.datePosted = datePosted;
      if (experienceLevel) filters.experienceLevel = experienceLevel.split(',');
      if (jobType) filters.jobType = jobType.split(',');
      if (remote) filters.remote = remote.split(',');

      const limitNum = parseInt(limit) || 10;

      const jobs = await jobScrapingService.searchJobs(filters, limitNum);

      // Store or update jobs in database
      const storedJobs = jobs.map(job => {
        const existingJob = db.jobs.find(j => j.id === job.id);
        if (existingJob) {
          // Update existing job
          Object.assign(existingJob, job, { updatedAt: new Date().toISOString() });
          return existingJob;
        } else {
          // Create new job
          const newJob = {
            ...job,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          };
          db.jobs.push(newJob);
          db.write();
          return newJob;
        }
      });

      res.json({
        success: true,
        count: storedJobs.length,
        jobs: storedJobs
      });
    } catch (error) {
      console.error('Error in searchJobs controller:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to search for jobs',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }

  // Get a specific job by ID
  async getJobById(req, res) {
    try {
      const { id } = req.params;

      // First check if we have it in our database
      let job = db.jobs.find(j => j.id === id);

      if (!job) {
        // If not in DB, fetch from LinkedIn
        job = await jobScrapingService.getJobDetails(id);

        // Store it for future use
        const jobWithTimestamps = {
          ...job,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
        db.jobs.push(jobWithTimestamps);
        db.write();
        job = jobWithTimestamps;
      }

      res.json({
        success: true,
        job
      });
    } catch (error) {
      console.error('Error in getJobById controller:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to retrieve job',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }

  // Get all stored jobs (with optional filtering)
  async getAllJobs(req, res) {
    try {
      // In a real app, you'd add filtering, pagination, sorting here
      const jobs = db.jobs;

      res.json({
        success: true,
        count: jobs.length,
        jobs
      });
    } catch (error) {
      console.error('Error in getAllJobs controller:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to retrieve jobs',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }
}

module.exports = new JobController();
