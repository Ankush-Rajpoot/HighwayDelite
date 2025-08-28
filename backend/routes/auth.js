import express from 'express';
import rateLimit from 'express-rate-limit';
import {
  signup,
  verifyOTP,
  login,
  resendOTP,
  googleAuth
} from '../controllers/authController.js';
import {
  validateSignup,
  validateLogin,
  validateOTP
} from '../middleware/validation.js';

const router = express.Router();

// Rate limiting for auth routes
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // limit each IP to 10 requests per windowMs
  message: {
    success: false,
    message: 'Too many authentication attempts, please try again later.'
  }
});

const otpLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 3, // limit each IP to 3 OTP requests per minute
  message: {
    success: false,
    message: 'Too many OTP requests, please try again later.'
  }
});

// Auth routes
router.post('/signup', authLimiter, validateSignup, signup);
router.post('/verify-otp', authLimiter, validateOTP, verifyOTP);
router.post('/login', authLimiter, validateLogin, login);
router.post('/resend-otp', otpLimiter, resendOTP);
router.post('/google', authLimiter, googleAuth);

export default router;