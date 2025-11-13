# CodePulse AI

> **Constructive Reviews. Better Results.**
>
> CodePulse AI is an AI-powered code review platform designed to help developers identify bugs, inefficiencies, and improvements in their code with just one click. Simply paste your code, and CodeCritic instantly analyzes it — highlighting potential issues, best practices, and optimization ideas.

[![Status](https://img.shields.io/badge/status-In%20Development-yellow)](https://github.com)
[![License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)
[![React](https://img.shields.io/badge/React-18-blue?logo=react)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite)](https://vitejs.dev/)

## ⚠️ Status

This project is **actively under development**. New features and improvements are being added regularly — including real-time AI review streaming. Your feedback and contributions are always welcome!

### 🚧 Future Features Coming Soon:
- 🔁 Real-time AI streaming reviews (using SSE or WebSockets)
- 💾 Saved reviews history
- 📊 Code quality scoring system with detailed metrics
- 🤝 Community review & peer feedback system
- 📈 Advanced analytics dashboard
- 🔄 Git integration for automated reviews
- 🎯 Custom review rules and policies
- 📱 Mobile app version



## ✨ Features

### Core Features
- **🔍 AI-Powered Code Review** — Get intelligent insights on your code quality, readability, and design
- **⚡ Instant Feedback** — Analyzes code and highlights potential issues instantly
- **🛡️ Security Scanning** — Detects potential vulnerabilities and security concerns
- **📚 Best Practices** — Enforces industry standards and design patterns
- **❌ Error Detection** — Catches bugs, inefficiencies, and edge cases
- **📝 Detailed Reports** — Comprehensive, actionable feedback with explanations
- **Dark/Light Mode available

### Technical Features
- 🎯 **Clean & Minimal UI** — Beautiful, distraction-free interface for developers
- 🌐 **Code Syntax Highlighting** — Powered by Prism.js for clean syntax visuals
- 📋 **Markdown-based Output** — Reviews formatted beautifully using react-markdown
- 📝 **Copy-Paste Support** — Easy code input with live editor
- 🎨 **Responsive & Modern Design** — Built with Tailwind CSS and Framer Motion
- 🏗️ **Modular Architecture** — Easy to scale, maintain, and contribute
- 🔐 **OAuth Authentication** — Sign in with Google or GitHub
- ⏱️ **Credit System** — Daily credit limits with 24-hour auto-reset
- 🌙 **Dark/Light Mode** — Theme switcher for user preference
- 👤 **User Profiles** — Profile dropdown with logout functionality

### 🎯 Feature Comparison

| Feature | Free Users | Authenticated |
|---------|-----------|---------------|
| Code Reviews | 1 per day | 5 per day |
| Credit Reset | 24 hours | 24 hours |
| Login Required | No | Yes |
| Profile Visible | No | Yes |
| Session Length | N/A | 7 days JWT |

---

## 🛠️ Tech Stack

### Frontend Layer
| Technology | Purpose |
|-----------|---------|
| **React 18** | UI library |
| **Vite 5** | Build tool & dev server |
| **Tailwind CSS** | Styling & responsive design |
| **Framer Motion** | Animations & transitions |
| **React Router** | Client-side routing |
| **Axios** | HTTP client for API requests |

### Code Editor & Display
| Technology | Purpose |
|-----------|---------|
| **react-simple-code-editor** | Code editing component |
| **PrismJS** | Syntax highlighting |
| **react-markdown** | Markdown rendering |
| **rehype-highlight** | Code block highlighting in reviews |

### API & Communication
| Technology | Purpose |
|-----------|---------|
| **Axios** | HTTP client for API requests |
| **Express.js** | Backend API server |
| **Node.js** | Runtime environment |

### Authentication
| Technology | Purpose |
|-----------|---------|
| **@react-oauth/google** | Google OAuth client |
| **JWT (jsonwebtoken)** | Token generation & verification |
| **express-rate-limit** | API rate limiting |

### Database
| Technology | Purpose |
|-----------|---------|
| **MongoDB** | NoSQL database for user data |
| **Mongoose** | MongoDB object modeling |

### AI Integration
| Technology | Purpose |
|-----------|---------|
| **Google Gemini API** | AI model for code analysis |
| **OpenAI API** | Alternative AI provider (optional) |
| **JavaScript (ES6+)** | Primary language |

---


## 📁 Project Structure

```
CodeCritic/
├── BackEnd/
│   ├── src/
│   │   ├── app.js                      # Express app setup
│   │   ├── server.js                   # Server entry point
│   │   ├── config/
│   │   │   └── database.js             # MongoDB connection setup
│   │   ├── models/
│   │   │   └── User.js                 # User schema with credits tracking
│   │   ├── middleware/
│   │   │   ├── auth.js                 # JWT authentication
│   │   │   └── rateLimiter.js          # Credit-based rate limiting
│   │   ├── controllers/
│   │   │   ├── ai.controller.js        # AI review & credits logic
│   │   │   └── auth.controller.js      # OAuth handlers
│   │   ├── routes/
│   │   │   ├── ai.routes.js            # AI review & credits routes
│   │   │   └── auth.routes.js          # OAuth routes
│   │   └── services/
│   │       └── ai.service.js           # Gemini AI integration
│   ├── package.json                    # Backend dependencies
│   ├── .env                            # Environment variables (not in git)
│   ├── .env.example                    # Environment template
│   └── README.md                       # Backend docs
│
├── Frontend/
│   ├── src/
│   │   ├── App.jsx                     # Main app component
│   │   ├── App.css                     # Component styling
│   │   ├── main.jsx                    # Entry point
│   │   ├── index.css                   # Global styles
│   │   ├── context/
│   │   │   ├── AuthContext.jsx         # Auth state management
│   │   │   └── ThemeContext.jsx        # Theme state management
│   │   ├── components/
│   │   │   ├── Navbar.jsx              # Navigation bar with user profile
│   │   │   ├── HeroSection.jsx         # Landing section
│   │   │   ├── CodeEditorSection.jsx   # Code input area with credits display
│   │   │   ├── ReviewPanel.jsx         # Review display panel
│   │   │   ├── Footer.jsx              # Footer component
│   │   │   └── ProtectedRoute.jsx      # Route protection
│   │   ├── pages/
│   │   │   ├── Home.jsx                # Main page with credit tracking
│   │   │   ├── Login.jsx               # Login page
│   │   │   └── GitHubCallback.jsx      # OAuth callback handler
│   │   ├── utils/
│   │   │   └── api.js                  # API client (reviews & credits)
│   │   └── assets/                     # Static assets
│   ├── public/                         # Public files
│   ├── package.json                    # Frontend dependencies
│   ├── vite.config.js                  # Vite configuration
│   ├── eslint.config.js                # ESLint configuration
│   ├── tailwind.config.js              # Tailwind configuration
│   ├── index.html                      # HTML template
│   ├── .env.local                      # Environment variables (local)
│   └── .env.example                    # Environment template
│
├── README.md                           # Main documentation
├── MONGODB_INTEGRATION.md              # MongoDB setup guide
├── .gitignore                          # Git ignore rules
└── LICENSE                             # MIT License
```
