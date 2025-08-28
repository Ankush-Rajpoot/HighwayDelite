# Note-Taking Application

A full-stack note-taking application built with React, Node.js, Express, and MongoDB.

## Features

- 🔐 User authentication (Email/OTP and Google OAuth)
- 📝 Create, read, and delete notes
- 📱 Mobile-responsive design
- 🎨 Modern UI with ShadCN components
- ✨ Smooth animations with Framer Motion
- 🔒 JWT-based authorization
- 📧 Email OTP verification

## Tech Stack

### Frontend
- React 18
- Vite
- TypeScript
- Tailwind CSS
- ShadCN/UI
- Framer Motion
- React Hook Form
- Zod validation

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT authentication
- Nodemailer for OTP emails
- Google OAuth 2.0
- bcryptjs for password hashing

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or cloud instance)
- Google OAuth credentials
- Email service credentials (Gmail recommended)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd note-taking-app
```

2. Install dependencies:
```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd server
npm install
cd ..
```

3. Environment Setup:

Create `.env` file in the root directory:
```env
VITE_API_URL=http://localhost:5000/api
VITE_GOOGLE_CLIENT_ID=your_google_client_id
```

Create `.env` file in the `server` directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/notes-app
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=7d

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# Email Configuration (Gmail)
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
EMAIL_FROM=your_email@gmail.com

# Frontend URL
CLIENT_URL=http://localhost:5174
```

4. Start the development servers:

```bash
# Start backend server
cd server
npm run dev

# In another terminal, start frontend
npm run dev
```

The application will be available at:
- Frontend: http://localhost:5174
- Backend: http://localhost:5000

## API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/verify-otp` - OTP verification
- `POST /api/auth/login` - User login
- `POST /api/auth/google` - Google OAuth login
- `POST /api/auth/resend-otp` - Resend OTP

### Notes
- `GET /api/notes` - Get user notes
- `POST /api/notes` - Create new note
- `DELETE /api/notes/:id` - Delete note

## Deployment

### Frontend (Vercel/Netlify)
1. Build the project: `npm run build`
2. Deploy the `dist` folder

### Backend (Railway/Render/Heroku)
1. Set environment variables
2. Deploy the `server` directory

### Database (MongoDB Atlas)
1. Create a MongoDB Atlas cluster
2. Update `MONGODB_URI` in environment variables

## Project Structure

```
├── src/
│   ├── components/         # Reusable UI components
│   ├── pages/             # Page components
│   ├── hooks/             # Custom React hooks
│   ├── lib/               # Utility functions
│   ├── types/             # TypeScript type definitions
│   └── App.tsx            # Main application component
├── server/
│   ├── controllers/       # Route controllers
│   ├── middleware/        # Express middleware
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   ├── utils/            # Utility functions
│   └── server.js         # Express server setup
└── public/               # Static assets
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License.