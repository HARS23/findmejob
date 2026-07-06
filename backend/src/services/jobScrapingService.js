const JobScrapingService = {
  scrapper: null,
  isInitialized: false,

  async initialize() {
    if (this.isInitialized) return;
    this.isInitialized = true;
    console.log('Mock LinkedIn scraper initialized successfully');
  },

  async searchJobs(filters, limit = 10) {
    if (!this.isInitialized) {
      await this.initialize();
    }

    // Mock data
    const mockJobs = [
      {
        id: '1',
        title: 'Software Engineer',
        companyName: 'Tech Corp',
        location: 'New York, NY',
        description: 'We are looking for a software engineer to join our team.',
        experienceLevel: 'mid',
        jobType: 'full-time',
        remote: false,
        postedAt: new Date().toISOString(),
        skills: ['JavaScript', 'React', 'Node.js'],
        benefits: ['Health insurance', '401k', 'Remote work'],
        applyUrl: 'https://example.com/apply/1'
      },
      {
        id: '2',
        title: 'Frontend Developer',
        companyName: 'Web Solutions Inc',
        location: 'San Francisco, CA',
        description: 'Join our team as a frontend developer.',
        experienceLevel: 'senior',
        jobType: 'full-time',
        remote: true,
        postedAt: new Date(Date.now() - 86400000).toISOString(), // yesterday
        skills: ['HTML', 'CSS', 'JavaScript', 'Vue.js'],
        benefits: ['Health insurance', 'Flexible hours'],
        applyUrl: 'https://example.com/apply/2'
      },
      {
        id: '3',
        title: 'Data Scientist',
        companyName: 'Data Insights',
        location: 'Remote',
        description: 'We are seeking a data scientist to analyze complex datasets.',
        experienceLevel: 'lead',
        jobType: 'contract',
        remote: true,
        postedAt: new Date(Date.now() - 172800000).toISOString(), // 2 days ago
        skills: ['Python', 'Machine Learning', 'SQL'],
        benefits: ['Flexible schedule', 'Learning budget'],
        applyUrl: 'https://example.com/apply/3'
      }
    ];

    // Filter by remote if specified
    let filtered = mockJobs;
    if (filters.remote && filters.remote.includes('true')) {
      filtered = mockJobs.filter(job => job.remote);
    } else if (filters.remote && filters.remote.includes('false')) {
      filtered = mockJobs.filter(job => !job.remote);
    }

    // Limit results
    return filtered.slice(0, limit);
  },

  async getJobDetails(jobId) {
    if (!this.isInitialized) {
      await this.initialize();
    }

    // Find the job by id in our mock data
    const mockJobs = [
      {
        id: '1',
        title: 'Software Engineer',
        companyName: 'Tech Corp',
        location: 'New York, NY',
        description: 'We are looking for a software engineer to join our team.<br><br>Responsibilities:<br>- Develop web applications<br>- Collaborate with team',
        experienceLevel: 'mid',
        jobType: 'full-time',
        remote: false,
        postedAt: new Date().toISOString(),
        skills: ['JavaScript', 'React', 'Node.js'],
        benefits: ['Health insurance', '401k', 'Remote work'],
        applyUrl: 'https://example.com/apply/1',
        companyDetails: {
          description: 'Tech Corp is a leading technology company.',
          location: 'New York, NY',
          size: '500-1000 employees',
          website: 'https://techcorp.example.com'
        },
        requirements: [
          'Bachelor\'s degree in Computer Science or related field',
          '3+ years of experience in web development',
          'Proficiency in JavaScript and React'
        ]
      },
      {
        id: '2',
        title: 'Frontend Developer',
        companyName: 'Web Solutions Inc',
        location: 'San Francisco, CA',
        description: 'Join our team as a frontend developer.<br><br>You will be responsible for:<br>- Creating responsive web pages<br>- Implementing UI designs',
        experienceLevel: 'senior',
        jobType: 'full-time',
        remote: true,
        postedAt: new Date(Date.now() - 86400000).toISOString(),
        skills: ['HTML', 'CSS', 'JavaScript', 'Vue.js'],
        benefits: ['Health insurance', 'Flexible hours'],
        applyUrl: 'https://example.com/apply/2',
        companyDetails: {
          description: 'Web Solutions Inc creates beautiful websites for clients.',
          location: 'San Francisco, CA',
          size: '50-200 employees',
          website: 'https://websolutions.example.com'
        },
        requirements: [
          '5+ years of experience in frontend development',
          'Expert in HTML, CSS, and JavaScript',
          'Experience with Vue.js or React'
        ]
      },
      {
        id: '3',
        title: 'Data Scientist',
        companyName: 'Data Insights',
        location: 'Remote',
        description: 'We are seeking a data scientist to analyze complex datasets.<br><br>Your role will include:<br>- Building predictive models<br>- Communicating insights to stakeholders',
        experienceLevel: 'lead',
        jobType: 'contract',
        remote: true,
        postedAt: new Date(Date.now() - 172800000).toISOString(),
        skills: ['Python', 'Machine Learning', 'SQL'],
        benefits: ['Flexible schedule', 'Learning budget'],
        applyUrl: 'https://example.com/apply/3',
        companyDetails: {
          description: 'Data Insights specializes in data analytics and AI solutions.',
          location: 'Remote',
          size: '20-50 employees',
          website: 'https://datainsights.example.com'
        },
        requirements: [
          'Master\'s degree in Data Science or Statistics',
          'Experience with Python and machine learning libraries',
          'Strong communication skills'
        ]
      }
    ];

    return mockJobs.find(job => job.id === jobId) || null;
  },

  async close() {
    this.isInitialized = false;
  }
};

module.exports = JobScrapingService;