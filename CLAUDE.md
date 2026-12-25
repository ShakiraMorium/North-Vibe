# North Vibe - Technical Documentation

## Overview
North Vibe is an avant-garde architectural streetwear storefront built with Next.js, featuring an interactive 2D/3D procedural rack canvas visualizer, editorial lookbook, drop countdown, and e-commerce checkout flows.

## Architecture
- `src/pages/`: Next.js Pages router (Home, 404, 500, API endpoints)
- `src/pages/api/`: Serverless endpoints for Checkout, Stripe Webhook, Contact, Notifications, and Newsletter
- `src/components/generals/`: Global layout and SEO wrappers
- `src/components/landing/`: Storefront landing sections, interactive rack canvas, cart bag, mobile menu, and overlays
- `src/constants/`: Brand metadata, garments catalog, and lookbook seasons
- `src/hooks/`: Custom React hooks for studio canvas, scroll locking, reduced motion, and focus trapping
- `src/lib/rack/`: Procedural 2D/3D garment rack simulation engine, geometry, prints, and textures
- `src/lib/studio/`: Studio environment orchestration, camera presets, and rendering loop
- `src/lib/`: Core utility libraries for cart, stock, money, database, and scrolling
- `src/styles/`: Dark aesthetic streetwear typography, Tailwind design system, and custom keyframes

## Development Commands
```bash
npm run dev     # Run Next.js local development server
npm run build   # Build production application bundle
npm run start   # Run production server
```
