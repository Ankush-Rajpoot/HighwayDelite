# Note-Taking Application

A full-stack note-taking application with modern authentication features including email/OTP verification and Google OAuth.

## 🚀 Features

- **Authentication System**
  - Email and OTP verification
  - Google OAuth 2.0 integration
  - JWT-based authorization
  - Secure password hashing

- **Note Management**
  - Create, read, and delete notes
  - Real-time data persistence
  - User-specific notes

- **Modern UI/UX**
  - Mobile-responsive design
  - Clean and intuitive interface
  - Smooth animations
  - Error handling with user feedback

- **Security**
  - Rate limiting
  - Input validation
  - CORS protection
  - Helmet security headers

## 🛠️ Technology Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development
- **Tailwind CSS** for styling
- **ShadCN/UI** components
- **Framer Motion** for animations
- **React Hook Form** with Zod validation
- **React Router** for navigation

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **JWT** authentication
- **Google Auth Library** for OAuth
- **Nodemailer** for email services
- **bcryptjs** for password hashing
- **Express Rate Limit** for security

## 📋 Prerequisites

Before running this application, ensure you have:

- Node.js (v18 or higher)
- MongoDB (local installation or MongoDB Atlas)
- Google OAuth 2.0 credentials
- Email service credentials (Gmail recommended)

## 🔧 Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd HighwayDelite
```

### 2. Install Dependencies

#### Frontend
```bash
cd frontend
npm install
```

#### Backend
```bash
cd ../backend
npm install
```

### 3. Environment Configuration

#### Frontend (.env)
Create a `.env` file in the `frontend` directory:
```env
VITE_API_URL=http://localhost:5000/api
VITE_GOOGLE_CLIENT_ID=your_google_client_id_here
```

#### Backend (.env)
Create a `.env` file in the `backend` directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/notes-app
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRES_IN=7d

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id_here
GOOGLE_CLIENT_SECRET=your_google_client_secret_here

# Email Configuration (Gmail)
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_gmail_app_password
EMAIL_FROM=your_email@gmail.com

# Frontend URL
CLIENT_URL=http://localhost:5174
```

### 4. Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized origins:
   - `http://localhost:5174` (development)
   - Your production domain
6. Copy Client ID and Secret to your `.env` files

### 5. Email Service Setup (Gmail)

1. Enable 2-factor authentication on your Gmail account
2. Generate an App Password:
   - Go to Google Account settings
   - Security → App passwords
   - Generate password for "Mail"
3. Use this app password in `EMAIL_PASS`

## 🚀 Running the Application

### Development Mode

1. **Start Backend Server**
```bash
cd backend
npm run dev
```
Server will run on `http://localhost:5000`

2. **Start Frontend Development Server**
```bash
cd frontend
npm run dev
```
Application will be available at `http://localhost:5174`

### Production Build

#### Frontend
```bash
cd frontend
npm run build
npm run preview
```

#### Backend
```bash
cd backend
npm start
```

## 📁 Project Structure

```
HighwayDelite/
├── frontend/
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── lib/           # Utility functions and API client
│   │   ├── types/         # TypeScript type definitions
│   │   └── App.tsx        # Main application component
│   ├── public/            # Static assets
│   └── package.json
│
├── backend/
│   ├── controllers/       # Route controllers
│   ├── middleware/        # Express middleware
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   ├── utils/            # Utility functions
│   ├── server.js         # Express server setup
│   └── package.json
│
└── README.md
```

## 🔗 API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration with email
- `POST /api/auth/verify-otp` - Verify OTP sent to email
- `POST /api/auth/login` - User login with email/password
- `POST /api/auth/google` - Google OAuth authentication
- `POST /api/auth/resend-otp` - Resend OTP verification code

### Notes Management
- `GET /api/notes` - Retrieve user's notes (authenticated)
- `POST /api/notes` - Create a new note (authenticated)
- `DELETE /api/notes/:id` - Delete a specific note (authenticated)

### Utility
- `GET /api/health` - Health check endpoint

## 🔒 Security Features

- **Rate Limiting**: Prevents spam and brute force attacks
- **Input Validation**: Server-side validation for all inputs
- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcrypt with salt rounds
- **CORS Protection**: Configured for specific origins
- **Helmet**: Security headers for Express.js
- **Environment Variables**: Sensitive data protection

## 🚀 Deployment

### Frontend Deployment (Vercel/Netlify)
1. Build the project: `npm run build` in frontend directory
2. Deploy the `dist` folder
3. Set environment variables in deployment platform

### Backend Deployment (Railway/Render/Heroku)
1. Deploy the `backend` directory
2. Set all environment variables
3. Ensure MongoDB connection string is configured

### Database (MongoDB Atlas)
1. Create MongoDB Atlas cluster
2. Update `MONGODB_URI` with Atlas connection string
3. Whitelist deployment server IP addresses

## 🧪 Testing

### Frontend
```bash
cd frontend
npm run lint
```

### Backend
```bash
cd backend
npm run dev  # Includes nodemon for development
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Support

For support, email [your-email@example.com] or create an issue in the repository.

---

**Built with ❤️ by [Your Name]**
