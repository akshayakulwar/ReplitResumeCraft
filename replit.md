# Professional Product Manager Portfolio

## Overview

This is a modern, responsive portfolio website for a Product Manager with 6+ years of experience across B2B SaaS and B2C commerce. The application showcases case studies, frameworks, writing, and professional experience through an interactive, accessible interface. Built with React and TypeScript, the portfolio emphasizes clean design, performance, and user experience while highlighting measurable business outcomes and product management expertise.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development patterns
- **Build Tool**: Vite for fast development and optimized production builds
- **Routing**: Wouter for lightweight client-side routing without complex dependencies
- **State Management**: React Query (TanStack Query) for server state management and caching
- **Styling**: Tailwind CSS with custom design system based on shadcn/ui components

### Component Architecture
- **Design System**: Custom component library built on Radix UI primitives for accessibility
- **Theme System**: Light/dark mode support with CSS custom properties and localStorage persistence
- **Layout Pattern**: Container-based responsive design with consistent spacing and typography
- **Card-Based UI**: Modular card components for case studies, frameworks, and blog posts
- **Interactive Elements**: Animated counters, hover effects, and smooth transitions

### Data Management
- **Content Structure**: JSON-based data storage for portfolio content in shared directory
- **Type Safety**: Comprehensive TypeScript schemas for all data structures
- **Static Content**: Case studies, frameworks, and blog posts stored as structured data
- **Form Handling**: React Hook Form with Zod validation for contact forms

### Backend Architecture
- **Server**: Express.js with TypeScript for API endpoints and static file serving
- **Database**: Drizzle ORM configured for PostgreSQL with Neon serverless database
- **Session Management**: Express sessions with PostgreSQL storage via connect-pg-simple
- **Development**: Hot module replacement and middleware for development workflow

### Authentication & Security
- **Session-Based Auth**: Express sessions for user authentication (if needed for admin features)
- **Input Validation**: Zod schemas for runtime type checking and validation
- **CORS & Security**: Express middleware for security headers and CORS handling

### Performance Optimizations
- **Code Splitting**: Vite's automatic code splitting for optimal bundle sizes
- **Image Optimization**: Responsive images with proper srcset attributes
- **Lazy Loading**: Component-level lazy loading for better initial page load
- **Caching Strategy**: React Query for intelligent data caching and background updates

### Accessibility Features
- **Semantic HTML**: Proper heading hierarchy and landmark elements
- **Keyboard Navigation**: Full keyboard accessibility for all interactive elements
- **Screen Reader Support**: ARIA labels, descriptions, and announcements
- **Color Contrast**: AA-compliant color contrast ratios (4.5:1 minimum)
- **Focus Management**: Visible focus indicators and logical tab order

### Design System
- **Color Palette**: Professional blue primary (#3B82F6), growth green (#10B981), selective orange (#F97316)
- **Typography**: Inter font family with consistent weight and sizing scales
- **Spacing**: Tailwind's consistent spacing system (4, 6, 8, 12, 16, 24px)
- **Component Variants**: Consistent button, card, and form component variations

## External Dependencies

### Core Framework Dependencies
- **React & TypeScript**: React 18 ecosystem with full TypeScript support
- **Vite**: Modern build tool with HMR and optimized production builds
- **Wouter**: Lightweight routing library for client-side navigation

### UI & Styling
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **Radix UI**: Unstyled, accessible component primitives
- **Lucide React**: Consistent icon system throughout the application
- **Class Variance Authority**: Type-safe component variant system

### Data & Forms
- **TanStack React Query**: Server state management and caching
- **React Hook Form**: Performant form handling with minimal re-renders
- **Zod**: Runtime type validation and schema definition
- **Date-fns**: Date manipulation and formatting utilities

### Database & Backend
- **Drizzle ORM**: Type-safe database queries and schema management
- **Neon Database**: Serverless PostgreSQL database hosting
- **Express.js**: Backend server for API endpoints and static serving
- **Connect PG Simple**: PostgreSQL session store for Express

### Development Tools
- **TypeScript**: Static type checking across the entire application
- **ESLint & Prettier**: Code quality and formatting tools
- **Replit Integration**: Development environment with live reloading

### Deployment Platform
- **Replit**: Cloud-based development and hosting platform
- **Custom Domain Support**: Ability to connect custom domains for professional presentation
- **Environment Variables**: Secure configuration management for database connections