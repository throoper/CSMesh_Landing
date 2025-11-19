# CS Mesh Landing Page

Landing page for CS Mesh - AI-powered task extraction from customer success calls.

## About

CS Mesh automates the post-call busywork by extracting tasks from CS calls and pushing them directly to project management tools like Jira, Monday, Linear, and Asana.

## Tech Stack

- **React** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Material-UI** - Component library
- **Framer Motion** - Animations
- **React Router** - Routing

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deployment

This landing page is optimized for deployment on:
- **Vercel** (recommended)
- **Netlify**
- **AWS S3 + CloudFront**
- **GitHub Pages**

### Vercel Deployment

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

Or connect your GitHub repo to Vercel for automatic deployments.

### Netlify Deployment

1. Install Netlify CLI: `npm i -g netlify-cli`
2. Run: `netlify deploy`
3. Follow the prompts

Or connect your GitHub repo to Netlify for automatic deployments.

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── Header.tsx      # Navigation header
│   └── WorkflowDiagram.tsx  # Process visualization
├── pages/              # Page components
│   └── LandingPage.tsx # Main landing page
├── constants/          # App constants
│   └── colors.ts       # Color system
└── App.tsx             # Root component

public/
└── screenshots/        # Product screenshots
```

## Features

- Responsive design
- Smooth animations
- SEO optimized
- Fast load times
- Clean, professional UI

## License

Proprietary - CS Mesh © 2025
