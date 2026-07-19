# NextStep - Decide Your Path 🚀

<div align="center">
  
![NextStep Logo](https://img.shields.io/badge/NextStep-Career%20Guidance-blue?style=for-the-badge)

**A comprehensive career guidance application to help students make informed decisions about their future.**

[Live Demo](https://next-step-opal-nine.vercel.app/) | [GRIET](https://www.griet.ac.in/) | [CSE Department](https://www.griet.ac.in/departments/cse/)

</div>

---

## 📋 Table of Contents

- [Overview](#overview)
- [Problem Statement](#problem-statement)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Configuration](#configuration)
- [Troubleshooting](#troubleshooting)
- [Team Members](#team-members)
- [License](#license)

---

## 📖 Overview

NextStep is a full-stack web application designed to address career confusion among students. The platform provides personalized career recommendations, detailed roadmaps, and comprehensive information to guide students in making informed career decisions.

**Live Application:** https://next-step-opal-nine.vercel.app/

---

## 🎯 Problem Statement

Many students face confusion while choosing the right academic stream and career path due to:
- ❌ Lack of proper guidance and awareness
- ❌ Limited knowledge of available opportunities
- ❌ No clear understanding of career paths
- ❌ Difficulty in identifying personal interests and skills

**NextStep solves this by providing:**
- ✅ Personalized career recommendations
- ✅ Comprehensive career information
- ✅ Interactive career exploration tools
- ✅ Step-by-step career roadmaps

---

## ✨ Features

- 🔍 **Career Explorer** - Browse 50+ career options with detailed information
- 🎯 **Path Finder** - Interactive questionnaire for personalized recommendations
- 🗺️ **Career Roadmaps** - Step-by-step guidance for achieving career goals
- 📊 **User Dashboard** - Track saved careers and progress
- 💡 **Smart Recommendations** - AI-powered career matching
- 📱 **Responsive Design** - Fully responsive across all devices
- 🔐 **User Authentication** - Secure login and registration
- 💾 **Save Careers** - Bookmark favorite careers for later reference

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|------------|---------|
| React.js 18 | Frontend Framework |
| React Router DOM | Client-side Routing |
| Tailwind CSS | Styling & UI Components |
| Axios | HTTP Client |
| React Icons | Icon Library |

### Backend
| Technology | Purpose |
|------------|---------|
| Node.js | Runtime Environment |
| Express.js | Web Framework |
| MongoDB | NoSQL Database |
| Mongoose | ODM (Object Data Modeling) |
| JWT | Authentication & Authorization |
| Bcryptjs | Password Hashing & Security |

### Deployment
| Platform | Purpose |
|----------|---------|
| Vercel | Frontend & Backend Hosting |
| MongoDB Atlas | Cloud Database |
| Cloudflare Tunnel | Secure tunneling |

---

## 📁 Project Structure

```
NextStep/
├── nextstep-project/
│   ├── frontend/                 # React Frontend Application
│   │   ├── public/              # Static files
│   │   ├── src/
│   │   │   ├── components/      # Reusable React components
│   │   │   ├── pages/           # Page components
│   │   │   ├── services/        # API services
│   │   │   ├── App.js
│   │   │   ├── index.js
│   │   │   └── index.css
│   │   ├── package.json
│   │   ├── tailwind.config.js
│   │   └── README.md
│   │
│   ├── backend/                  # Express.js Backend API
│   │   ├── config/              # Configuration files
│   │   ├── controllers/         # Request handlers
│   │   ├── middleware/          # Custom middleware
│   │   ├── models/              # Database schemas
│   │   ├── routes/              # API routes
│   │   ├── server.js            # Main server file
│   │   ├── seed.js              # Database seeding
│   │   ├── package.json
│   │   ├── .env.example
│   │   └── README.md
│   │
│   ├── vercel.json              # Vercel configuration
│   └── README.md
│
├── requirements.txt             # Python dependencies (if needed)
├── README.md                    # This file
└── .gitignore
```

---

## 📋 Prerequisites

Before running the application, ensure you have:

### System Requirements
- **Node.js**: v14 or higher ([Download](https://nodejs.org/))
- **npm**: Comes with Node.js (or use yarn)
- **MongoDB**: Local installation or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cloud account
- **Git**: For version control

### Verify Installation
```bash
# Check Node.js version
node --version

# Check npm version
npm --version

# Check MongoDB (if local installation)
mongod --version
```

---

## 🚀 Installation & Setup

### Step 1: Clone the Repository

```bash
# Clone the repository
git clone https://github.com/Abhinav19092007/NextStep.git

# Navigate to the project directory
cd NextStep
```

### Step 2: Setup Backend

```bash
# Navigate to backend directory
cd nextstep-project/backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Configure your .env file (see Configuration section below)
# Edit .env and add your MongoDB URI and other configurations

# Seed the database (optional - populates initial career data)
npm run seed

# Start the backend server
npm run dev
```

### Step 3: Setup Frontend

```bash
# Open a new terminal and navigate to frontend directory
cd nextstep-project/frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Configure your .env file
# Edit .env and add your backend API URL

# Start the frontend development server
npm start
```

### Step 4: Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Documentation**: http://localhost:5000/api/docs (if available)

---

## ▶️ Running the Application

### Development Mode (Recommended)

**Terminal 1 - Backend:**
```bash
cd nextstep-project/backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd nextstep-project/frontend
npm start
```

### Production Mode

**Build Frontend:**
```bash
cd nextstep-project/frontend
npm run build
```

**Start Backend in Production:**
```bash
cd nextstep-project/backend
npm start
```

---

## 🔌 API Endpoints

### Authentication Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|----------------|
| POST | `/api/users/register` | Register a new user | No |
| POST | `/api/users/login` | Login user | No |

### Career Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|----------------|
| GET | `/api/careers` | Get all careers | No |
| GET | `/api/careers/:id` | Get single career by ID | No |
| POST | `/api/careers/recommend` | Get career recommendations | No |
| POST | `/api/careers/filter` | Filter careers by criteria | No |

### User Endpoints (Protected)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|----------------|
| GET | `/api/users/profile` | Get user profile | Yes |
| PUT | `/api/users/profile` | Update user profile | Yes |
| POST | `/api/users/save-career/:id` | Save a career | Yes |
| GET | `/api/users/saved-careers` | Get all saved careers | Yes |
| DELETE | `/api/users/save-career/:id` | Remove saved career | Yes |

### Roadmap Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|----------------|
| GET | `/api/roadmaps/:careerId` | Get roadmap for career | No |
| POST | `/api/roadmaps/create` | Create custom roadmap | Yes |

---

## ⚙️ Configuration

### Backend Environment Variables (.env)

Create a `.env` file in `nextstep-project/backend/` with the following:

```bash
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Configuration
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/nextstep?retryWrites=true&w=majority
# For local MongoDB:
# MONGODB_URI=mongodb://localhost:27017/nextstep

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here_change_in_production
JWT_EXPIRE=7d

# CORS Configuration
CORS_ORIGIN=http://localhost:3000

# Email Configuration (if using email features)
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password

# API Configuration
API_URL=http://localhost:5000
```

### Frontend Environment Variables (.env)

Create a `.env` file in `nextstep-project/frontend/` with the following:

```bash
# API Configuration
REACT_APP_API_URL=http://localhost:5000

# Application Configuration
REACT_APP_NAME=NextStep
REACT_APP_VERSION=1.0.0

# Feature Flags
REACT_APP_DEBUG=true
```

---

## 🔧 Troubleshooting

### Common Issues & Solutions

#### 1. **MongoDB Connection Error**
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:**
- Ensure MongoDB is running locally: `mongod`
- Or verify your MongoDB Atlas connection string in `.env`
- Check internet connection for cloud database

#### 2. **Port Already in Use**
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution:**
```bash
# Find process using port 5000
lsof -i :5000

# Kill the process
kill -9 <PID>

# Or use a different port in .env
PORT=5001
```

#### 3. **Node Modules Issues**
```
Error: Cannot find module 'express'
```
**Solution:**
```bash
# Remove node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall dependencies
npm install
```

#### 4. **Frontend Won't Start**
```
Error: REACT_APP_API_URL is not set
```
**Solution:**
- Ensure `.env` file exists in frontend directory
- Check that `REACT_APP_API_URL` is correctly set
- Restart the development server after adding `.env`

#### 5. **CORS Error**
```
Access to XMLHttpRequest blocked by CORS policy
```
**Solution:**
- Verify `CORS_ORIGIN` in backend `.env` matches frontend URL
- Clear browser cache and restart servers
- Check that both servers are running

### Debug Mode

**Backend Debug:**
```bash
DEBUG=nextstep:* npm run dev
```

**Frontend Debug:**
- Open browser DevTools: F12 or Cmd+Option+I
- Check Console and Network tabs

---

## 📊 Database Seeding

Populate initial career data:

```bash
cd nextstep-project/backend

# Seed the database
npm run seed

# This will add:
# - 50+ career profiles
# - Sample skill requirements
# - Career roadmaps
# - Industry information
```

---

## 🚀 Deployment

### Deploy to Vercel

1. **Push to GitHub**
```bash
git push origin main
```

2. **Connect to Vercel**
- Go to [Vercel Dashboard](https://vercel.com)
- Connect your GitHub repository
- Configure environment variables

3. **Configure vercel.json**
```json
{
  "experimentalServices": {
    "frontend": {
      "entrypoint": "frontend",
      "routePrefix": "/",
      "framework": "create-react-app"
    },
    "backend": {
      "entrypoint": "backend",
      "routePrefix": "/_/backend"
    }
  }
}
```

---

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 👥 Team Members

| Name | Roll Number | Role | GitHub |
|------|-------------|------|--------|
| Kavali Sai Kumar | 24241A05DJ | Full Stack Developer | [@kavalisaikumar](https://github.com) |
| Konne Keshav | 24241A05DN | Backend Developer | [@konnekeshav](https://github.com) |
| Nandyala Sai Kumar Reddy | 24241A05DZ | Frontend Developer | [@nandyalasaikumarreddy](https://github.com) |
| Paindla Abhinav | 24241A05E6 | UI/UX Designer | [@Abhinav19092007](https://github.com/Abhinav19092007) |

**Project Mentor:** S. Soujanya, Assistant Professor  
**Institution:** Gokaraju Rangaraju Institute of Engineering and Technology (GRIET)

---

## 📚 Additional Resources

- [React Documentation](https://react.dev/)
- [Express.js Guide](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vercel Deployment Guide](https://vercel.com/docs)

---

## 📝 License

This project is developed as part of the academic curriculum at GRIET. All rights reserved.

---

## 📞 Support

For issues, questions, or suggestions:

1. Check [Troubleshooting](#troubleshooting) section
2. Open an [Issue on GitHub](https://github.com/Abhinav19092007/NextStep/issues)
3. Contact the team through GRIET

---

## 🙏 Acknowledgments

- GRIET for providing the platform and resources
- All contributors and supporters
- The open-source community for amazing tools and libraries

---

<div align="center">
  Made with ❤️ by Team NextStep
  
  ⭐ If you find this project helpful, please consider giving it a star!
</div>
