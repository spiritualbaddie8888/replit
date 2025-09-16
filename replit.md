# AutomateFlow - Modern Business Automation Platform

## Overview

AutomateFlow is a German-language business automation platform that provides comprehensive solutions for process automation, AI integration, and system optimization. The application serves as a professional marketing website to showcase automation services including workflow optimization, AI-powered solutions, system integrations, and data analytics. Built with modern web technologies, it features a dark theme design with responsive layouts, contact forms, and service presentations targeting business clients seeking digital transformation solutions.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development patterns
- **Routing**: Wouter for lightweight client-side routing with single-page application architecture
- **Styling**: Tailwind CSS with custom design system featuring dark theme, consistent spacing, and responsive breakpoints
- **UI Components**: Shadcn/ui component library built on Radix UI primitives for accessibility and consistency
- **Animations**: Framer Motion for smooth page transitions, scroll animations, and interactive elements
- **State Management**: TanStack React Query for server state management and caching
- **Form Handling**: React Hook Form with Zod validation for type-safe form processing

### Backend Architecture
- **Runtime**: Node.js with Express.js framework for RESTful API endpoints
- **Language**: TypeScript with ES modules for modern JavaScript features and type safety
- **API Structure**: RESTful endpoints with proper HTTP status codes and JSON responses
- **Rate Limiting**: Express rate limiting middleware for contact form submission protection
- **Request Logging**: Custom middleware for API request monitoring and debugging
- **Error Handling**: Centralized error handling with proper status codes and user-friendly messages

### Data Storage Solutions
- **Primary Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Database Provider**: Neon Database for serverless PostgreSQL hosting
- **Schema Management**: Drizzle Kit for database migrations and schema versioning
- **Development Storage**: In-memory storage fallback for development environments
- **Data Models**: User management and contact request tracking with proper relationships

### Authentication and Authorization
- **Session Management**: PostgreSQL-based session storage using connect-pg-simple
- **User System**: Basic user authentication with username/password credentials
- **Password Security**: Secure password handling with proper validation
- **Session Configuration**: Configurable session timeouts and security settings

### Development and Build Tools
- **Build System**: Vite for fast development server, hot module replacement, and optimized production builds
- **TypeScript Configuration**: Strict TypeScript settings with path mapping for clean imports
- **Code Quality**: Consistent code formatting and linting standards
- **Development Experience**: Hot reloading, error overlays, and development-specific tooling

## External Dependencies

### Third-Party Services
- **Email Service**: SendGrid integration for transactional emails and contact form notifications
- **Database Hosting**: Neon Database for managed PostgreSQL with connection pooling
- **Font Provider**: Google Fonts for Inter typography family
- **Icon Library**: Font Awesome for social media and UI icons

### Key Libraries and Frameworks
- **UI Framework**: React with TypeScript for component-based architecture
- **Database ORM**: Drizzle ORM with PostgreSQL dialect for type-safe database operations
- **Validation**: Zod for runtime type checking and form validation
- **Animation**: Framer Motion for smooth animations and transitions
- **Styling**: Tailwind CSS with PostCSS for utility-first styling approach
- **Component Library**: Radix UI primitives with shadcn/ui wrapper components
- **Date Handling**: date-fns for date formatting and manipulation
- **HTTP Client**: Native fetch API with custom wrapper for API requests

### Development Dependencies
- **Build Tool**: Vite with React plugin for fast development and building
- **Runtime**: TSX for TypeScript execution in Node.js environment
- **Bundler**: ESBuild for production server bundling
- **Package Manager**: NPM with lockfile version 3 for dependency management