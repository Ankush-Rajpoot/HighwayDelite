import User from '../models/User.js';
import { generateToken } from '../utils/jwt.js';
import emailService from '../utils/email.js';
import { OAuth2Client } from 'google-auth-library';

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User with this email already exists'
      });
    }

    // Create new user
    const user = new User({
      name,
      email,
      password
    });

    // Generate and send OTP
    const otp = user.generateOTP();
    await user.save();

    // Send OTP email
    try {
      await emailService.sendOTP(email, otp, name);
    } catch (emailError) {
      // If email fails, delete the user and return error
      await User.findByIdAndDelete(user._id);
      return res.status(500).json({
        success: false,
        message: 'Failed to send verification email. Please try again.'
      });
    }

    res.status(201).json({
      success: true,
      message: 'User created successfully. Please check your email for verification code.',
      requiresOTP: true
    });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during signup'
    });
  }
};

export const verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    if (user.isVerified) {
      return res.status(400).json({
        success: false,
        message: 'User is already verified'
      });
    }

    if (!user.verifyOTP(otp)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid or expired OTP'
      });
    }

    // Mark user as verified and clear OTP
    user.isVerified = true;
    user.clearOTP();
    await user.save();

    // Generate JWT token
    const token = generateToken(user._id);

    res.json({
      success: true,
      message: 'Email verified successfully',
      user: user.toJSON(),
      token
    });
  } catch (error) {
    console.error('OTP verification error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during OTP verification'
    });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Check if user signed up with Google
    if (user.googleId && !user.password) {
      return res.status(400).json({
        success: false,
        message: 'Please sign in with Google'
      });
    }

    // Verify password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Check if user is verified
    if (!user.isVerified) {
      return res.status(401).json({
        success: false,
        message: 'Please verify your email first'
      });
    }

    // Generate JWT token
    const token = generateToken(user._id);

    res.json({
      success: true,
      message: 'Login successful',
      user: user.toJSON(),
      token
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during login'
    });
  }
};

export const resendOTP = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    if (user.isVerified) {
      return res.status(400).json({
        success: false,
        message: 'User is already verified'
      });
    }

    // Generate new OTP
    const otp = user.generateOTP();
    await user.save();

    // Send OTP email
    await emailService.sendOTP(email, otp, user.name);

    res.json({
      success: true,
      message: 'OTP sent successfully'
    });
  } catch (error) {
    console.error('Resend OTP error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to resend OTP'
    });
  }
};

export const googleAuth = async (req, res) => {
  try {
    const { credential } = req.body;

    if (!credential) {
      return res.status(400).json({
        success: false,
        message: 'Google credential is required'
      });
    }

    // Validate environment variables
    if (!process.env.GOOGLE_CLIENT_ID) {
      console.error('GOOGLE_CLIENT_ID environment variable is not set');
      return res.status(500).json({
        success: false,
        message: 'Google authentication is not properly configured'
      });
    }

    let payload;
    try {
      // Verify the Google token
      const ticket = await googleClient.verifyIdToken({
        idToken: credential,
        audience: process.env.GOOGLE_CLIENT_ID
      });
      payload = ticket.getPayload();
    } catch (verifyError) {
      console.error('Google token verification failed:', verifyError);
      
      if (verifyError.message.includes('Token used too late')) {
        return res.status(400).json({
          success: false,
          message: 'Google token has expired. Please try again.'
        });
      }
      
      if (verifyError.message.includes('Invalid token')) {
        return res.status(400).json({
          success: false,
          message: 'Invalid Google token. Please try again.'
        });
      }

      return res.status(400).json({
        success: false,
        message: 'Google token verification failed. Please try again.'
      });
    }

    const { sub: googleId, email, name, picture, email_verified } = payload;

    // Validate required fields from Google
    if (!googleId || !email || !name) {
      return res.status(400).json({
        success: false,
        message: 'Incomplete user information from Google'
      });
    }

    // Check if email is verified by Google
    if (!email_verified) {
      return res.status(400).json({
        success: false,
        message: 'Please use a verified Google account'
      });
    }

    // Check if user exists by email or Google ID
    let user = await User.findOne({
      $or: [
        { email },
        { googleId }
      ]
    });

    if (user) {
      // User exists - handle different scenarios
      if (user.googleId && user.googleId !== googleId) {
        return res.status(400).json({
          success: false,
          message: 'This email is associated with a different Google account'
        });
      }

      if (!user.googleId) {
        // Link Google account to existing email account
        user.googleId = googleId;
        user.avatar = picture;
        user.isVerified = true; // Google accounts are pre-verified
        await user.save();
      } else {
        // Update avatar if Google provides a new one
        if (picture && picture !== user.avatar) {
          user.avatar = picture;
          await user.save();
        }
      }
    } else {
      // Create new user with Google account
      try {
        user = new User({
          name,
          email,
          googleId,
          avatar: picture,
          isVerified: true // Google accounts are pre-verified
        });
        await user.save();
      } catch (createError) {
        console.error('Error creating Google user:', createError);
        
        if (createError.code === 11000) {
          return res.status(400).json({
            success: false,
            message: 'An account with this email already exists'
          });
        }
        
        throw createError;
      }
    }

    // Generate JWT token
    const token = generateToken(user._id);

    // Log successful authentication
    console.log(`Google authentication successful for user: ${user.email}`);

    res.json({
      success: true,
      message: 'Google authentication successful',
      user: user.toJSON(),
      token
    });
  } catch (error) {
    console.error('Google auth error:', error);
    
    res.status(500).json({
      success: false,
      message: 'Server error during Google authentication'
    });
  }
};