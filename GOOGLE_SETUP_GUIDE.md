# Google OAuth Setup Guide

## Current Configuration
- **Client ID**: `your_google_client_id_here`
- **Client Secret**: `your_google_client_secret_here`

> **Note**: Replace the placeholder values above with your actual Google OAuth credentials from Google Cloud Console.

## Steps to Configure Google OAuth

### 1. Go to Google Cloud Console
1. Visit: https://console.cloud.google.com/
2. Select your project or create a new one

### 2. Enable Google+ API (if not already enabled)
1. Go to "APIs & Services" > "Library"
2. Search for "Google+ API" and enable it
3. Also enable "Google Identity" if available

### 3. Configure OAuth Consent Screen
1. Go to "APIs & Services" > "OAuth consent screen"
2. Choose "External" user type
3. Fill in required fields:
   - App name: "Note Taking App"
   - User support email: your email
   - Developer contact: your email
4. Add scopes: `email`, `profile`, `openid`
5. Add test users if in testing mode

### 4. Configure OAuth 2.0 Client
1. Go to "APIs & Services" > "Credentials"
2. Find your OAuth 2.0 Client ID (starts with numbers and ends with .apps.googleusercontent.com)
3. Click "Edit" (pencil icon)

### 5. Add Authorized JavaScript Origins
Add these URLs to "Authorized JavaScript origins":
```
http://localhost:5174
http://127.0.0.1:5174
https://yourdomain.com  (for production)
```

**IMPORTANT**: After adding these origins, it may take a few minutes for the changes to propagate.

### 6. Important Notes
- **DO NOT** add any "Authorized redirect URIs" - we're using Google Identity Services which doesn't need them
- Make sure your app is published or add your email as a test user
- The consent screen must be configured properly

### 7. Verify Setup
After configuration:
1. Restart your frontend development server
2. Try the Google Sign-In button
3. You should see the Google OAuth popup

## Troubleshooting
- If you see "client_id undefined": Check that the `.env` file exists in frontend directory
- If you see "redirect_uri_mismatch": You have redirect URIs configured (remove them)
- If you see "access_blocked": Your app needs to be published or you need to be added as a test user

## Production Deployment
When deploying to production:
1. Add your production domain to "Authorized JavaScript origins"
2. Update the `CLIENT_URL` in your backend environment variables
3. Make sure your OAuth consent screen is published
