import express from 'express';
import Message from '../models/Message.model.js';
import authMiddleware from '../middleware/auth.middleware.js';
import spamMiddleware from '../middleware/spam.middleware.js';
import { contactLimiter } from '../middleware/rateLimit.middleware.js';

const router = express.Router();

// @route   POST /api/messages
// @desc    Create new contact message
// @access  Public
router.post('/', contactLimiter, spamMiddleware, async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    const ip = req.ip || req.connection.remoteAddress;

    const newMessage = await Message.create({
      name,
      email,
      subject,
      message,
      ip
    });

    res.status(201).json({
      success: true,
      message: 'Message sent successfully',
      data: newMessage
    });
  } catch (error) {
    console.error('Create message error:', error);
    res.status(500).json({
      success: false,
      message: 'Error sending message'
    });
  }
});

// @route   GET /api/messages
// @desc    Get all messages
// @access  Private (Admin only)
router.get('/', authMiddleware, async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      count: messages.length,
      data: messages
    });
  } catch (error) {
    console.error('Get messages error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching messages'
    });
  }
});

// @route   DELETE /api/messages/:id
// @desc    Delete message
// @access  Private (Admin only)
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const message = await Message.findByIdAndDelete(req.params.id);

    if (!message) {
      return res.status(404).json({
        success: false,
        message: 'Message not found'
      });
    }

    res.json({
      success: true,
      message: 'Message deleted successfully'
    });
  } catch (error) {
    console.error('Delete message error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting message'
    });
  }
});

// @route   PATCH /api/messages/:id/read
// @desc    Mark message as read
// @access  Private (Admin only)
router.patch('/:id/read', authMiddleware, async (req, res) => {
  try {
    const message = await Message.findByIdAndUpdate(
      req.params.id,
      { read: true },
      { new: true }
    );

    if (!message) {
      return res.status(404).json({
        success: false,
        message: 'Message not found'
      });
    }

    res.json({
      success: true,
      data: message
    });
  } catch (error) {
    console.error('Mark read error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating message'
    });
  }
});

export default router;
