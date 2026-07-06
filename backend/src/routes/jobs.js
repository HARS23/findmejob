const express = require('express');
const router = express.Router();
const jobController = require('../controllers/jobController');

// Search for jobs
// GET /api/jobs/search?keywords=software+engineer&location=remote
router.get('/search', jobController.searchJobs);

// Get a specific job by ID
// GET /api/jobs/:id
router.get('/:id', jobController.getJobById);

// Get all stored jobs (with optional query parameters for filtering)
// GET /api/jobs
router.get('/', jobController.getAllJobs);

module.exports = router;