# React + Vite Frontend - AI Resume MERN App

A modern React + Vite frontend application for the AI Resume MERN App, featuring TypeScript support, SCSS styling, and comprehensive tooling for development and production builds.

## 📋 Table of Contents

- [Overview](#overview)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Tech Stack](#tech-stack)
- [Development](#development)
- [Building for Production](#building-for-production)
- [Environment Variables](#environment-variables)
- [Configuration](#configuration)
- [Contributing Guidelines](#contributing-guidelines)
- [Troubleshooting](#troubleshooting)
- [License](#license)

## 🎯 Overview

This is the frontend layer of the AI Resume MERN (MongoDB, Express, React, Node.js) application. It provides a user-friendly interface for interacting with AI-powered resume features.

**Key Features:**
- ⚡ Hot Module Replacement (HMR) for instant feedback during development
- 🎨 SCSS support for advanced styling
- 📝 TypeScript for type-safe code
- 🚀 Vite for ultra-fast builds
- 🛣️ React Router for client-side routing
- 🔌 Axios for API communication
- 🎯 ESLint for code quality
- 🏗️ Modular component architecture

## 📦 Prerequisites

- **Node.js** v16 or higher (recommended: v18+)
- **npm** v7+ or **yarn** v1.22+
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Git for version control

### Verify Installation

```bash
node --version
npm --version
```

## 🚀 Installation

### 1. Navigate to the Frontend Directory

```bash
cd Frontend
```

### 2. Install Dependencies

Using npm:
```bash
npm install
```

Or using yarn:
```bash
yarn install
```

### 3. Verify Installation

```bash
npm run lint
```

This ensures all dependencies are properly installed.

## 📜 Available Scripts

All commands should be run from the `Frontend` directory:

### Development

```bash
npm run dev
```
- Starts the development server with HMR
- Available at `http://localhost:5173`
- Changes auto-reload in the browser

### Build

```bash
npm run build
```
- Builds the project for production
- Optimizes and minifies code
- Output in `dist/` directory
- Ready for deployment

### Preview

```bash
npm run preview
```
- Preview the production build locally
- Available at `http://localhost:4173`
- Useful for testing before deployment

### Linting

```bash
npm run lint
```
- Runs ESLint to check code quality
- Identifies potential issues
- Follows configured rules

## 📁 Project Structure

```
Frontend/
├── src/
│   ├── components/          # Reusable React components
│   │   ├── Header/
│   │   ├── Footer/
│   │   ├── Navigation/
│   │   └── ...
│   ├── pages/               # Page components (views)
│   │   ├── Home/
│   │   ├── Resume/
│   │   ├── Dashboard/
│   │   └── ...
│   ├── services/            # API services (Axios instances)
│   │   └── api.js
│   ├── styles/              # SCSS stylesheets
│   │   ├── main.scss
│   │   ├── variables.scss
│   │   └── ...
│   ├── utils/               # Utility functions
│   │   ├── helpers.js
│   │   └── constants.js
│   ├── hooks/               # Custom React hooks
│   ├── contexts/            # React Context API
│   ├── App.jsx              # Main App component
│   └── main.jsx             # Application entry point
├── public/                  # Static assets
│   ├── favicon.ico
│   └── ...
├── .env                     # Environment variables (local)
├── .env.example             # Environment variables template
├── .eslintrc.cjs            # ESLint configuration
├── vite.config.js           # Vite configuration
├── package.json             # Project dependencies & scripts
├── index.html               # HTML template
└── README.md                # This file
```

## 🛠️ Tech Stack

| Technology | Purpose | Version |
|-----------|---------|---------|
| **React** | UI library | ^18.0 |
| **Vite** | Build tool & dev server | ^4.0 |
| **TypeScript** | Type safety | ^5.0 |
| **React Router** | Client-side routing | ^6.0 |
| **Axios** | HTTP client for API calls | ^1.0 |
| **SCSS** | Advanced styling | - |
| **React Icons** | Icon library | ^4.0 |
| **ESLint** | Code linting | ^8.0 |

## 💻 Development

### Starting Development Server

```bash
npm run dev
```

The application will open at `http://localhost:5173`

### Key Development Features

1. **Hot Module Replacement (HMR)** - Instant code reload without full page refresh
2. **Fast Refresh** - Component state preserved during edits
3. **Source Maps** - Easy debugging with original source code
4. **ESLint Integration** - Real-time code quality feedback

### Code Organization Best Practices

- Keep components focused and reusable
- Use TypeScript for type safety
- Organize styles in SCSS modules
- Use custom hooks for shared logic
- Maintain clear separation of concerns

## 🏗️ Building for Production

### Create Optimized Build

```bash
npm run build
```

This generates:
- Minified and bundled JavaScript
- Optimized assets
- Source maps for debugging
- Output directory: `dist/`

### Preview Production Build

```bash
npm run preview
```

Allows you to test the production build locally before deployment.

### Deployment Checklist

- [ ] All dependencies updated: `npm update`
- [ ] Code linting passed: `npm run lint`
- [ ] Build completes without errors: `npm run build`
- [ ] Preview build works: `npm run preview`
- [ ] Environment variables configured
- [ ] API endpoints verified
- [ ] All tests passing (if applicable)

## 🔐 Environment Variables

### Setup

1. Create a `.env` file in the Frontend directory:

```bash
cp .env.example .env
```

### Required Environment Variables

```env
# API Configuration
VITE_API_URL=http://localhost:5000
VITE_API_TIMEOUT=10000

# Application Configuration
VITE_APP_NAME=AI Resume Builder
VITE_APP_VERSION=1.0.0

# Optional: Analytics, Third-party APIs
VITE_ANALYTICS_ID=your_analytics_id
```

### Important Notes

- Prefix all environment variables with `VITE_` (Vite requirement)
- Never commit `.env` file to version control
- Use `.env.example` as a template
- Different environments may need different `.env` files:
  - `.env.local` (local development)
  - `.env.production` (production)
  - `.env.staging` (staging)

## ⚙️ Configuration

### Vite Configuration (`vite.config.js`)

Customize build settings, proxy configuration, and plugin options here.

### ESLint Configuration (`.eslintrc.cjs`)

Enforces code quality standards. Key rules:
- React best practices
- Accessibility standards
- Code style consistency
- No unused variables

### TypeScript Configuration (`tsconfig.json`)

Defines TypeScript compiler options and strict type-checking rules.

## 🤝 Contributing Guidelines

### Before Starting Development

1. Create a new branch from `main`:
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. Keep your branch up to date:
   ```bash
   git pull origin main
   ```

### During Development

1. **Follow ESLint Rules**
   ```bash
   npm run lint
   ```

2. **Use TypeScript** - Add type annotations for better type safety

3. **Component Best Practices**
   - Keep components small and focused
   - Use functional components with hooks
   - Prop validation with TypeScript interfaces
   - Meaningful component names

4. **Code Style**
   - Use SCSS for styling (not inline styles when possible)
   - Follow consistent naming conventions
   - Add comments for complex logic
   - Keep code DRY (Don't Repeat Yourself)

### Commit Guidelines

```bash
# Format: type: description
git commit -m "feat: add resume preview component"
git commit -m "fix: resolve styling issues on mobile"
git commit -m "docs: update README with setup instructions"
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`

## 🔧 Troubleshooting

### Port Already in Use

If port 5173 is already in use:

```bash
# Change port in vite.config.js or use:
npm run dev -- --port 3000
```

### Dependencies Not Installing

```bash
# Clear npm cache
npm cache clean --force

# Remove node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Build Fails

```bash
# Check for TypeScript errors
npm run lint

# Clear Vite cache
rm -rf dist node_modules/.vite

# Rebuild
npm run build
```

### HMR Not Working

- Check that `http://localhost:5173` is accessible
- Verify firewall isn't blocking connections
- Try clearing browser cache: `Ctrl+Shift+Delete` (Chrome)

### API Requests Failing

- Verify `VITE_API_URL` in `.env` matches backend URL
- Ensure backend server is running
- Check browser console for CORS errors
- Verify backend has CORS enabled

### Memory Issues During Build

```bash
# Increase Node memory limit
NODE_OPTIONS=--max-old-space-size=4096 npm run build
```

## 📝 License

This project is part of the **AI Resume MERN App** project.

---

## 📞 Support & Questions

For issues or questions:
1. Check the [Troubleshooting](#troubleshooting) section
2. Review the documentation links in [Tech Stack](#tech-stack)
3. Open an issue in the repository
4. Contact the development team

---

**Last Updated:** 2024 | **React Version:** 18+ | **Vite Version:** 4+
