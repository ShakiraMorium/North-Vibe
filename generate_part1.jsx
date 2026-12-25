import fs from 'fs';
import path from 'path';

const ROOT = 'd:/north-vibe';

// Helper to write files ensuring dir exists
function writeFile(relPath, content) {
  const fullPath = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content.trimStart(), 'utf8');
  console.log(`Created: ${relPath}`);
}

// 1. Root & Config Files
writeFile('.gitignore', `# Dependencies
/node_modules
/.pnp
.pnp.js

# Testing
/coverage

# Next.js
/.next/
/out/

# Production
/build

# Misc
.DS_Store
*.pem

# Debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Local env files
.env*.local
.env

# Vercel
.vercel

# TypeScript
*.tsbuildinfo
next-env.d.ts
`);

writeFile('CLAUDE.md', `# North Vibe - Technical Documentation

## Overview
North Vibe is an avant-garde architectural streetwear storefront built with Next.js, featuring an interactive 2D/3D procedural rack canvas visualizer, editorial lookbook, drop countdown, and e-commerce checkout flows.

## Architecture
- \`src/pages/\`: Next.js Pages router (Home, 404, 500, API endpoints)
- \`src/pages/api/\`: Serverless endpoints for Checkout, Stripe Webhook, Contact, Notifications, and Newsletter
- \`src/components/generals/\`: Global layout and SEO wrappers
- \`src/components/landing/\`: Storefront landing sections, interactive rack canvas, cart bag, mobile menu, and overlays
- \`src/constants/\`: Brand metadata, garments catalog, and lookbook seasons
- \`src/hooks/\`: Custom React hooks for studio canvas, scroll locking, reduced motion, and focus trapping
- \`src/lib/rack/\`: Procedural 2D/3D garment rack simulation engine, geometry, prints, and textures
- \`src/lib/studio/\`: Studio environment orchestration, camera presets, and rendering loop
- \`src/lib/\`: Core utility libraries for cart, stock, money, database, and scrolling
- \`src/styles/\`: Dark aesthetic streetwear typography, Tailwind design system, and custom keyframes

## Development Commands
\`\`\`bash
npm run dev     # Run Next.js local development server
npm run build   # Build production application bundle
npm run start   # Run production server
\`\`\`
`);

writeFile('components.json', JSON.stringify({
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "default",
  "rsc": false,
  "tsx": false,
  "tailwind": {
    "config": "tailwind.config.js",
    "css": "src/styles/globals.css",
    "baseColor": "neutral",
    "cssVariables": true
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils"
  }
}, null, 2) + '\n');

writeFile('next.config.js', `/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['images.unsplash.com', 'north-vibe.com'],
  },
};

module.exports = nextConfig;
`);

writeFile('postcss.config.mjs', `export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
`);

writeFile('jsconfig.json', JSON.stringify({
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    },
    "jsx": "preserve"
  },
  "include": ["src/**/*", "instrumentation.js"]
}, null, 2) + '\n');

writeFile('instrumentation.js', `export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    console.log('[North Vibe] Instrumentation system initialized.');
  }
}
`);

writeFile('package.json', JSON.stringify({
  "name": "north-vibe",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "clsx": "^2.1.1",
    "lucide-react": "^0.475.0",
    "next": "^15.1.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "tailwind-merge": "^2.6.0"
  },
  "devDependencies": {
    "autoprefixer": "^10.4.20",
    "postcss": "^8.5.1",
    "tailwindcss": "^3.4.17"
  }
}, null, 2) + '\n');

writeFile('public/favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <rect width="64" height="64" rx="14" fill="#0A0A0C"/>
  <path d="M18 46V18L32 38V18" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M36 18L46 38L56 18" stroke="#00E5FF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="32" cy="46" r="3" fill="#00E5FF"/>
</svg>
`);

console.log('Root & Config files written successfully.');
