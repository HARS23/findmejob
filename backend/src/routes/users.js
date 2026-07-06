const express = require('express');
const router = express.Router();
const db = require('../utils/db');

// Get all users
// GET /api/users
router.get('/', (req, res) => {
  try {
    const users = db.users;
    res.json({
      success: true,
      count: users.length,
      users: users.map(user => {
        // Don't send password hashes to the client
        const { passwordHash, ...userWithoutPassword } = user;
        return userWithoutPassword;
      })
    });
  } catch (error) {
    console.error('Error in get users route:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve users'
    });
  }
});

// Get a specific user by ID
// GET /api/users/:id
router.get('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const user = db.users.find(u => u.id === id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Don't send password hash to client
    const { passwordHash, ...userWithoutPassword } = user;
    res.json({
      success: true,
      user: userWithoutPassword
    });
  } catch (error) {
    console.error('Error in get user by ID route:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve user'
    });
  }
});

module.exports = router;