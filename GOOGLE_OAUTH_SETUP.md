**🚨 CRITICAL: To Fix Google Sign-In CORS Errors**

Your Google Client ID: `your_google_client_id_here`

**IMMEDIATE ACTION REQUIRED:**

1. **Go to [Google Cloud Console](https://console.cloud.google.com/apis/credentials)**
2. **Find your OAuth 2.0 Client ID** (replace the placeholder above with your actual Client ID)
3. **Click "Edit" (pencil icon)**
4. **Add these to "Authorized JavaScript origins":**
   ```
   http://localhost:5174
   http://127.0.0.1:5174
   ```
5. **Add these to "Authorized redirect URIs":**
   ```
   http://localhost:5174
   http://127.0.0.1:5174
   ```
6. **Click "SAVE"**

**Why this fixes the errors:**
- ✅ Stops "CORS headers" errors
- ✅ Stops "ERR_FAILED" network errors  
- ✅ Allows Google popup to work properly
- ✅ Enables FedCM compatibility

**After updating Google Cloud Console:**
- Refresh your browser
- Clear browser cache if needed
- Google Sign-In should work immediately

---

## Original Setup Instructions

Your Google Client ID is already configured in the environment files. Follow the steps below only if you need to create a new OAuth configuration.

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Name your project (e.g., "Notes App")

## Step 2: Enable Google Identity Services

1. In the Google Cloud Console, go to **APIs & Services** > **Library**
2. Search for "Google Identity Services API" 
3. Click on it and press **Enable**

## Step 3: Create OAuth 2.0 Credentials

1. Go to **APIs & Services** > **Credentials**
2. Click **+ CREATE CREDENTIALS** > **OAuth client ID**
3. If prompted, configure the OAuth consent screen first:
   - Choose **External** user type
   - Fill in required fields:
     - App name: "Notes App"
     - User support email: your email
     - Developer contact information: your email
   - Add scopes: `email`, `profile`, `openid`
   - Add test users if needed

4. For OAuth client ID:
   - Application type: **Web application**
   - Name: "Notes App Web Client"
   
## Step 4: Configure Authorized Origins

In the OAuth client configuration, add these **Authorized JavaScript origins**:

### Development:
```
http://localhost:5174
```

### Production (replace with your domain):
```
https://yourdomain.com
```

## Step 5: No Callback URLs Needed

**Important**: For Google Identity Services (the modern approach we're using), you do **NOT** need to configure "Authorized redirect URIs". The library handles authentication differently than traditional OAuth flows.

## Step 6: Get Your Credentials

1. After creating the OAuth client, you'll see your:
   - **Client ID** (starts with something like `123456789-abcdef.apps.googleusercontent.com`)
   - **Client Secret** (you can view this in the credentials page)

## Step 7: Configure Environment Variables

Add to your `.env` files:

### Backend (.env):
```env
GOOGLE_CLIENT_ID=your_actual_client_id_here
GOOGLE_CLIENT_SECRET=your_actual_client_secret_here
```

### Frontend (.env):
```env
VITE_GOOGLE_CLIENT_ID=your_actual_client_id_here
```

## Step 8: Testing

1. Start your backend server: `npm run dev`
2. Start your frontend: `npm run dev`
3. Navigate to `http://localhost:5174`
4. Try signing up or logging in with Google

## Common Issues & Solutions

### "Invalid Origin" Error
- Make sure `http://localhost:5174` is added to Authorized JavaScript origins
- Check that you're accessing the app from the exact URL in the origins list

### "Client ID not found" Error
- Verify the Client ID is correctly copied to both environment files
- Ensure there are no extra spaces or characters

### "App not verified" Warning
- During development, you'll see an "unverified app" warning
- Click "Advanced" > "Go to [App Name] (unsafe)" to continue
- For production, you'll need to verify your app with Google

### Environment Variables Not Loading
- Make sure your `.env` files are in the correct directories
- Restart both servers after changing environment variables
- Check that variable names match exactly (case-sensitive)

## OAuth Consent Screen Setup

For production deployment, configure the OAuth consent screen:

1. **App Information**:
   - App name: Your app name
   - App logo: Upload a logo (optional)
   - App domain: Your production domain

2. **Authorized Domains**:
   - Add your production domain (e.g., `yourdomain.com`)

3. **Developer Contact Information**:
   - Add valid email addresses

4. **Scopes**:
   - Add these scopes:
     - `../auth/userinfo.email`
     - `../auth/userinfo.profile`
     - `openid`

## Security Considerations

1. **Never expose Client Secret in frontend code** - it should only be in your backend environment
2. **Use HTTPS in production** - Google requires HTTPS for production OAuth
3. **Validate tokens on the backend** - always verify Google tokens server-side
4. **Use environment variables** - never hardcode credentials in your source code

## Production Deployment Checklist

- [ ] Update Authorized JavaScript origins with production URL
- [ ] Set up OAuth consent screen for external users
- [ ] Configure proper environment variables on production server
- [ ] Ensure HTTPS is enabled
- [ ] Test Google OAuth flow on production environment
