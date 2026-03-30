# Techies Pathfinder

Discover the best path into technology based on your interests, goals, and strengths.

## Project Overview

Techies Pathfinder is a React web application designed to help users explore various technology career paths. The platform uses interactive assessments and personalized recommendations to guide learners through their tech journey.

## Project Structure

```
techies-pathfinder/
├── public/
│   └── index.html           # Main HTML file
├── src/
│   ├── components/          # Reusable React components
│   │   └── Common/         # Shared UI components
│   ├── pages/              # Full page components (route-based)
│   ├── layouts/            # Layout wrappers and templates
│   ├── routes/             # Routing configuration
│   ├── data/               # Constants, mock data, static data
│   ├── hooks/              # Custom React hooks
│   ├── context/            # React Context providers
│   ├── services/           # Business logic and API services
│   ├── admin/              # Admin panel components
│   ├── assets/             # Static assets (images, icons, fonts)
│   │   ├── images/        # Image files
│   │   └── icons/         # Icon files
│   ├── styles/             # Global CSS and utilities
│   ├── App.js              # Main App component
│   ├── App.css             # App styles
│   ├── index.js            # React entry point
│   └── index.css           # Global styles
├── package.json            # Project dependencies
├── .gitignore              # Git ignore rules
├── .env.example            # Environment variables template
└── README.md               # This file
```

## Directory Descriptions

### `/src/components`
Reusable React components. Each component should be self-contained and modular.
- Keep components focused on a single responsibility
- Include component-specific CSS files
- Create subdirectories for related components

### `/src/pages`
Full page components representing routes in the application.
- Each page is typically a route handler
- Pages compose multiple components
- Keep business logic minimal

### `/src/layouts`
Layout wrapper components that define page structure.
- MainLayout: Standard page layout
- AdminLayout: Admin-specific layout
- AuthLayout: Authentication pages layout

### `/src/routes`
Centralized routing configuration.
- Define all routes in one place
- Export route constants for consistency
- Easy to maintain navigation structure

### `/src/data`
Static data, constants, and mock data.
- `constants.js`: App-wide constants
- Store career paths, skills data
- Keep mock data for development and testing

### `/src/hooks`
Custom React hooks for reusable logic.
- `useForm`: Form state management
- `useFetch`: Data fetching
- Follow naming convention: `use*`

### `/src/context`
React Context API providers for global state.
- `UserContext`: User authentication and profile
- `ThemeContext`: App theme management
- Each context includes Provider and custom hook

### `/src/services`
Business logic, API calls, and utilities.
- `api.js`: API client
- `auth.js`: Authentication logic
- Keep service functions pure and reusable

### `/src/admin`
Admin panel components and functionality.
- Separate from main application
- Admin-specific pages and components
- Protected routes and access control

### `/src/assets`
Static files and resources.
- `images/`: Images (PNG, JPG, SVG)
- `icons/`: Icon files
- `fonts/`: Custom font files (if needed)

### `/src/styles`
Global styles and CSS utilities.
- `variables.css`: CSS custom properties
- `utilities.css`: Utility classes
- Keep component styles in their own files

## Getting Started

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file from `.env.example`:
   ```bash
   cp .env.example .env
   ```

4. Update environment variables as needed

### Running the Application

Start the development server:
```bash
npm start
```

The application will open at `http://localhost:3000`

### Building for Production

Create an optimized production build:
```bash
npm run build
```

### Running Tests

Run the test suite:
```bash
npm test
```

## Development Guidelines

### File Naming Conventions
- Components: PascalCase (e.g., `UserProfile.js`)
- Regular files: camelCase (e.g., `utils.js`)
- CSS files: Same as component name (e.g., `UserProfile.css`)

### Import Organization
1. React imports
2. Third-party library imports
3. Local component imports
4. Local utility/service imports
5. Style imports

### Component Structure
```javascript
import React from 'react';
import './ComponentName.css';

// Component logic
function ComponentName(props) {
  // Component code
  return (
    // JSX
  );
}

export default ComponentName;
```

## Git Workflow

- Create feature branches from main
- Keep commits atomic and descriptive
- Use meaningful commit messages
- Create pull requests for code review

## Environment Variables

See `.env.example` for required environment variables.

## Contributing

Please follow the project structure and guidelines when contributing. Ensure code is clean, modular, and well-documented.

## License

[Add your license here]

---

**Last Updated**: March 2026
