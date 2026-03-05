import express from 'express';
import Writing from '../models/Writing.model.js';
import authMiddleware from '../middleware/auth.middleware.js';

const router = express.Router();

// @route   GET /api/writings
// @desc    Get all published writings
// @access  Public
router.get('/', async (req, res) => {
  try {
    const writings = await Writing.find({ published: true })
      .sort({ createdAt: -1 })
      .select('-content'); // Exclude full content for list view

    res.json({
      success: true,
      count: writings.length,
      data: writings
    });
  } catch (error) {
    console.error('Get writings error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching writings'
    });
  }
});

// @route   GET /api/writings/:slug
// @desc    Get single writing by slug
// @access  Public
router.get('/:slug', async (req, res) => {
  try {
    const writing = await Writing.findOne({ 
      slug: req.params.slug, 
      published: true 
    });

    if (!writing) {
      return res.status(404).json({
        success: false,
        message: 'Writing not found'
      });
    }

    res.json({
      success: true,
      data: writing
    });
  } catch (error) {
    console.error('Get writing error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching writing'
    });
  }
});

// @route   POST /api/writings
// @desc    Create new writing
// @access  Private (Admin only)
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { title, content, excerpt, tags, published } = req.body;

    const writing = await Writing.create({
      title,
      content,
      excerpt,
      tags,
      published
    });

    res.status(201).json({
      success: true,
      data: writing
    });
  } catch (error) {
    console.error('Create writing error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating writing'
    });
  }
});

// @route   PUT /api/writings/:id
// @desc    Update writing
// @access  Private (Admin only)
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const writing = await Writing.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!writing) {
      return res.status(404).json({
        success: false,
        message: 'Writing not found'
      });
    }

    res.json({
      success: true,
      data: writing
    });
  } catch (error) {
    console.error('Update writing error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating writing'
    });
  }
});

// @route   DELETE /api/writings/:id
// @desc    Delete writing
// @access  Private (Admin only)
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const writing = await Writing.findByIdAndDelete(req.params.id);

    if (!writing) {
      return res.status(404).json({
        success: false,
        message: 'Writing not found'
      });
    }

    res.json({
      success: true,
      message: 'Writing deleted successfully'
    });
  } catch (error) {
    console.error('Delete writing error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting writing'
    });
  }
});

export default router;
