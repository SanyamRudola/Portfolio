import SpamBlock from '../models/SpamBlock.model.js';

export const spamMiddleware = async (req, res, next) => {
  try {
    const email = req.body.email;
    const ip = req.ip || req.connection.remoteAddress;

    // Check if email or IP is blocked
    const isBlocked = await SpamBlock.findOne({
      $or: [
        { identifier: email, type: 'email' },
        { identifier: ip, type: 'ip' }
      ]
    });

    if (isBlocked) {
      return res.status(403).json({
        success: false,
        message: 'Your access has been restricted. Please contact support.'
      });
    }

    next();
  } catch (error) {
    console.error('Spam middleware error:', error);
    next(); // Continue even if spam check fails
  }
};

export default spamMiddleware;
