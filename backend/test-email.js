import dotenv from 'dotenv';

// Load environment variables FIRST
dotenv.config();

import emailService from './utils/email.js';

async function testEmailService() {
  try {
    console.log('Testing email service...');
    console.log('Email User:', process.env.EMAIL_USER);
    console.log('Email Pass:', process.env.EMAIL_PASS ? 'Set (length: ' + process.env.EMAIL_PASS.length + ')' : 'Not set');
    
    // Reinitialize the email service after env vars are loaded
    emailService.initializeTransporter();
    
    await emailService.verifyConnection();
    console.log('✅ Email service is working correctly!');
    
    // Optionally send a test email
    // await emailService.sendOTP('test@example.com', '123456', 'Test User');
    // console.log('✅ Test email sent successfully!');
    
  } catch (error) {
    console.error('❌ Email service test failed:', error.message);
  }
  
  process.exit(0);
}

testEmailService();
