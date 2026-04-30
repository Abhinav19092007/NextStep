# NextStep Frontend

A modern React.js application for career guidance and exploration.

## 🚀 Features

- **Career Explorer**: Browse and search through various career options
- **Path Finder**: Interactive questionnaire for personalized career recommendations
- **User Dashboard**: Track saved careers and exploration progress
- **Career Roadmaps**: Step-by-step guidance for achieving career goals

## 🛠️ Tech Stack

- **React.js 18** - Frontend framework
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API requests
- **React Icons** - Icon library

## 📁 Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js
│   │   └── Footer.js
│   ├── pages/
│   │   ├── Home.js
│   │   ├── CareerExplorer.js
│   │   ├── PathFinder.js
│   │   ├── Dashboard.js
│   │   └── About.js
│   ├── services/
│   │   ├── api.js
│   │   └── careerService.js
│   ├── App.js
│   ├── index.js
│   └── index.css
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🔧 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Steps

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Update `.env` with your backend API URL:
```
REACT_APP_API_URL=http://localhost:5000/api
```

5. Start development server:
```bash
npm start
```

The app will run at `http://localhost:3000`

## 🎨 Tailwind CSS Configuration

The project uses a custom Tailwind configuration with:
- Custom color palette (primary, secondary)
- Custom font family (Inter)
- Custom component classes (btn-primary, card, input-field)

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

## 🔗 API Integration

The frontend connects to the backend via REST API endpoints:
- `/api/careers` - Career data endpoints
- `/api/users` - User management endpoints
- `/api/roadmaps` - Career roadmap endpoints

## 📦 Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## 👥 Team

- Kavali Sai Kumar (24241A05DJ) - Full Stack Developer
- Konne Keshav (24241A05DN) - Backend Developer
- Nandyala Sai Kumar Reddy (24241A05DZ) - Frontend Developer
- Paindla Abhinav (24241A05E6) - UI/UX Designer

## 📄 License

This project is developed as part of the Real-Time/Field-based Research Project at Gokaraju Rangaraju Institute of Engineering and Technology.