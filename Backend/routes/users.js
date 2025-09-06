const express = require('express');
const router = express.Router();
const User = require('../models/usermodel');
const Project = require('../models/projectmodel');

// @route   GET /api/users/:id
// @desc    Get user profile with projects
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({ msg: 'User not found' });
    }

    const projects = await Project.find({ author: req.params.id }).populate('author', 'username');

    res.json({ user, projects });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server Error' });
  }
});

module.exports = router;