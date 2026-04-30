# NextStep Backend

A robust Node.js/Express backend API for the NextStep career guidance application.

## 🚀 Features

- **RESTful API** - Well-structured API endpoints
- **MongoDB Integration** - Mongoose ODM for database operations
- **JWT Authentication** - Secure user authentication
- **Input Validation** - Request data validation
- **Error Handling** - Comprehensive error handling middleware
- **CORS Support** - Cross-origin resource sharing enabled

## 🛠️ Tech Stack

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - JSON Web Tokens for authentication
- **Bcryptjs** - Password hashing

## 📁 Project Structure

```
backend/
├── config/
│   └── db.js              # Database configuration
├── controllers/
│   ├── careerController.js # Career endpoints logic
│   ├── userController.js   # User endpoints logic
│   └── roadmapController.js # Roadmap endpoints logic
├── middleware/
│   └── auth.js            # Authentication middleware
├── models/
│   ├── User.js            # User model
│   ├── Career.js          # Career model
│   └── Roadmap.js         # Roadmap model
├── routes/
│   ├── careerRoutes.js    # Career routes
│   ├── userRoutes.js      # User routes
│   └── roadmapRoutes.js   # Roadmap routes
├── .env.example           # Environment variables template
├── package.json           # Dependencies
├── server.js              # Entry point
└── README.md              # Documentation
```

## 🔧 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Steps

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Configure environment variables in `.env`:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/nextstep
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:3000
```

5. Start MongoDB (if using local):
```bash
mongod
```

6. Run the server:
```bash
# Development mode
npm run dev

# Production mode
npm start
```

The API will run at `http://localhost:5000`

## 📡 API Endpoints

### Careers

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/careers` | Get all careers |
| GET | `/api/careers/:id` | Get single career |
| GET | `/api/careers/category/:category` | Get careers by category |
| GET | `/api/careers/search?q=query` | Search careers |
| POST | `/api/careers/recommend` | Get personalized recommendations |
| POST | `/api/careers` | Create career (Admin) |
| PUT | `/api/careers/:id` | Update career (Admin) |
| DELETE | `/api/careers/:id` | Delete career (Admin) |

### Users

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/users/register` | Register new user |
| POST | `/api/users/login` | Login user |
| GET | `/api/users/profile` | Get user profile (Protected) |
| PUT | `/api/users/profile` | Update profile (Protected) |
| POST | `/api/users/save-career/:id` | Save career (Protected) |
| DELETE | `/api/users/saved-careers/:id` | Remove saved career (Protected) |
| GET | `/api/users/saved-careers` | Get saved careers (Protected) |

### Roadmaps

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/roadmaps` | Get all roadmaps |
| GET | `/api/roadmaps/:careerId` | Get roadmap for career |
| POST | `/api/roadmaps` | Create roadmap (Admin) |
| PUT | `/api/roadmaps/:id` | Update roadmap (Admin) |
| DELETE | `/api/roadmaps/:id` | Delete roadmap (Admin) |

## 🔐 Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

### User Registration Example

```bash
curl -X POST http://localhost:5000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'
```

### Login Example

```bash
curl -X POST http://localhost:5000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

## 🗄️ Database Models

### User Model
- name, email, password (hashed)
- educationLevel, stream
- interests[], skills[]
- savedCareers[], careerProgress[]

### Career Model
- title, icon, category, description
- requiredQualifications[], skills[]
- jobRoles[], industries[]
- roadmap[], marketDemand
- avgSalary, workEnvironments[]

### Roadmap Model
- career (reference)
- title, description, totalDuration
- prerequisites[], milestones[]
- tips[], successStories[]

## 🧪 Testing

```bash
npm test
```

## 📦 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port | 5000 |
| NODE_ENV | Environment | development |
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/nextstep |
| JWT_SECRET | JWT secret key | (required) |
| JWT_EXPIRE | Token expiration | 7d |
| FRONTEND_URL | Frontend URL for CORS | http://localhost:3000 |

## 👥 Team

- Kavali Sai Kumar (24241A05DJ) - Full Stack Developer
- Konne Keshav (24241A05DN) - Backend Developer
- Nandyala Sai Kumar Reddy (24241A05DZ) - Frontend Developer
- Paindla Abhinav (24241A05E6) - UI/UX Designer

## 📄 License

This project is developed as part of the Real-Time/Field-based Research Project at Gokaraju Rangaraju Institute of Engineering and Technology.