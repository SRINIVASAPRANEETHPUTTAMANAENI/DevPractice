const express = require('express');
const router = express.Router();
const Project = require('../models/projectmodel');
const auth = require('../middleware/authmiddleware');

// @route   POST /api/projects
// @desc    Create a new project
// @access  Private
router.post('/', auth, async (req, res) => {
  try {
    const { title, description, section, techStack, figmaLink, githubUrl, liveUrl, referenceLink, files, thumbnail } = req.body;
    const author = req.user.id;
    let referencedAuthorId = null;

    // Logic to extract referenced author ID from the reference link
    if (referenceLink) {
        // Assuming the reference link is in the format 'http://localhost:5173/profile/:id'
        const urlParts = referenceLink.split('/');
        const authorIdFromUrl = urlParts[urlParts.length - 1]; // Get the last part of the URL
        if (authorIdFromUrl.length === 24) { // Basic check for a valid ObjectId length
            referencedAuthorId = authorIdFromUrl;
        }
    }

    const newProject = new Project({
      title,
      description,
      section,
      techStack,
      figmaLink,
      githubUrl,
      liveUrl,
      referenceLink,
      files,
      thumbnail,
      author,
      referencedAuthorId, // SAVE THE NEW FIELD
    });

    const project = await newProject.save();
    res.status(201).json(project);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server Error' });
  }
});

// @route   GET /api/projects
// @desc    Get all projects with optional filters
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { section } = req.query;
    let projects;

    if (section) {
      projects = await Project.find({ section }).populate('author', 'username');
    } else {
      projects = await Project.find().populate('author', 'username');
    }

    res.json(projects);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server Error' });
  }
});

// @route   GET /api/projects/:id
// @desc    Get a single project by ID and increment views
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const project = await Project.findById(req.params.id).populate('author', 'username');
    if (!project) {
      return res.status(404).json({ msg: 'Project not found' });
    }
    
    project.views += 1;
    await project.save();
    
    res.json(project);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server Error' });
  }
});

// @route   PUT /api/projects/like/:id
// @desc    Like or unlike a project
// @access  Private
router.put('/like/:id', auth, async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ msg: 'Project not found' });
    }

    if (project.likes.includes(req.user.id)) {
      project.likes = project.likes.filter(
        (userId) => userId.toString() !== req.user.id.toString()
      );
    } else {
      project.likes.unshift(req.user.id);
    }

    await project.save();
    res.json(project.likes);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server Error' });
  }
});

// @route   DELETE /api/projects/:id
// @desc    Delete a project
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ msg: 'Project not found' });
    }

    if (project.author.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'User not authorized' });
    }

    await project.deleteOne();
    res.json({ msg: 'Project removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server Error' });
  }
});

// @route   PUT /api/projects/:id
// @desc    Update a project
// @access  Private
router.put('/:id', auth, async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ msg: 'Project not found' });
    }
    
    if (project.author.toString() !== req.user.id) {
        return res.status(401).json({ msg: 'User not authorized' });
    }

    const updatedProject = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedProject);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server Error' });
  }
});

module.exports = router;