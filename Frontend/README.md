# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://v[...])
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-v[...])

## Project Overview

A React + Vite frontend application for an AI Resume MERN App, featuring TypeScript support, SCSS styling, and modern development tools.

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Installation

1. Navigate to the Frontend directory:

```bash
cd Frontend
```

2. Install dependencies:

```bash
npm install
```

## Available Scripts

- `npm run dev` - Start the development server with Hot Module Replacement (HMR)
- `npm run build` - Build the project for production
- `npm run lint` - Run ESLint to check code quality
- `npm run preview` - Preview the production build locally

## Project Structure

```
Frontend/
├── src/
│   ├── components/     # Reusable React components
│   ├── pages/         # Page components
│   ├── styles/        # SCSS stylesheets
│   ├── App.jsx        # Main App component
│   └── main.jsx       # Entry point
├── public/            # Static assets
├── package.json       # Project dependencies
└── vite.config.js     # Vite configuration
```

## Tech Stack

- **React** - UI library
- **Vite** - Build tool and dev server
- **TypeScript** - Type safety
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **SCSS** - Styling
- **React Icons** - Icon library
- **ESLint** - Code linting

## Development

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Build for Production

```bash
npm run build
```

## Environment Variables

Create a `.env` file in the Frontend directory (if needed):

```
VITE_API_URL=http://localhost:5000
```

## Contributing

When developing:

1. Follow ESLint rules
2. Use TypeScript for type safety
3. Keep components modular and reusable
4. Use SCSS for styling

## License

This is part of the AI Resume MERN App project.
