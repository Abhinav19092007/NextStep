# NextStep - Decide Your Path

<div align="center">
  
  ![NextStep Logo](https://img.shields.io/badge/NextStep-Career%20Guidance-blue?style=for-the-badge)

  **A comprehensive career guidance application to help students make informed decisions about their future.**

  [GRIET](https://www.griet.ac.in/) | [CSE Department](https://www.griet.ac.in/departments/cse/) | Batch D8

</div>

---

## 📋 Overview

NextStep is a full-stack web application designed to address career confusion among students. The platform provides personalized career recommendations, detailed roadmaps, and comprehensive information about various academic streams and career opportunities.

## 🎯 Problem Statement

Many students face confusion while choosing the right academic stream and career path due to:
- Lack of proper guidance and awareness
- Limited knowledge of available opportunities
- No clear understanding of career paths
- Difficulty in identifying personal interests and skills

## ✨ Features

- 🔍 **Career Explorer** - Browse 50+ career options with detailed information
- 🎯 **Path Finder** - Interactive questionnaire for personalized recommendations
- 🗺️ **Career Roadmaps** - Step-by-step guidance for career goals
- 📊 **User Dashboard** - Track saved careers and progress
- 💡 **Smart Recommendations** - AI-powered career matching
- 📱 **Responsive Design** - Works on all devices

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|------------|---------|
| React.js 18 | Frontend Framework |
| React Router DOM | Client-side Routing |
| Tailwind CSS | Styling |
| Axios | HTTP Client |
| React Icons | Icon Library |

### Backend
| Technology | Purpose |
|------------|---------|
| Node.js | Runtime Environment |
| Express.js | Web Framework |
| MongoDB | Database |
| Mongoose | ODM |
| JWT | Authentication |
| Bcryptjs | Password Hashing |

## 📁 Project Structure

```
nextstep-project/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   └── Footer.js
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── CareerExplorer.js
│   │   │   ├── PathFinder.js
│   │   │   ├── Dashboard.js
│   │   │   └── About.js
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   └── careerService.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   ├── tailwind.config.js
│   └── README.md
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── careerController.js
│   │   ├── userController.js
│   │   └── roadmapController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Career.js
│   │   └── Roadmap.js
│   ├── routes/
│   │   ├── careerRoutes.js
│   │   ├── userRoutes.js
│   │   └── roadmapRoutes.js
│   ├── package.json
│   ├── server.js
│   └── README.md
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd nextstep-project
```

2. **Setup Backend**
```bash
cd backend
npm install
cp .env.example .env
# Configure your .env file
npm run dev
```

3. **Setup Frontend**
```bash
cd ../frontend
npm install
npm start
```

4. **Access the application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 📡 API Endpoints

### Public Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/careers` | Get all careers |
| GET | `/api/careers/:id` | Get single career |
| POST | `/api/careers/recommend` | Get recommendations |
| POST | `/api/users/register` | Register user |
| POST | `/api/users/login` | Login user |

### Protected Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users/profile` | Get user profile |
| PUT | `/api/users/profile` | Update profile |
| POST | `/api/users/save-career/:id` | Save career |
| GET | `/api/users/saved-careers` | Get saved careers |

## 🎓 Expected Outcomes

- Clear and structured career guidance for students
- Personalized career path recommendations
- Reduced confusion in career decision-making
- Comprehensive career information platform
- Improved confidence in career choices

## 👥 Team Members

| Name | Roll Number | Role |
|------|-------------|------|
| Kavali Sai Kumar | 24241A05DJ | Full Stack Developer |
| Konne Keshav | 24241A05DN | Backend Developer |
| Nandyala Sai Kumar Reddy | 24241A05DZ | Frontend Developer |
| Paindla Abhinav | 24241A05E6 | UI/UX Designer |

**Project Mentor:** S. Soujanya, Assistant Professor

## 🏫 Institution

**Gokaraju Rangaraju Institute of Engineering and Technology**

Department of Computer Science and Engineering

Real-Time/Field-based Research Project

Domain: Full Stack Web Development | Batch: D8

## 📄 License

This project is developed as part of the academic curriculum at GRIET.

---

<div align="center">
  Made with ❤️ by Team NextStep
</div>