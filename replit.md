# Visitor Management System

## Overview

A modern visitor management application built with React, Express, and TypeScript. The system provides a mobile-first interface for registering and managing visitor check-ins and check-outs, with offline functionality and real-time data synchronization. The application is designed for organizations that need to track visitor access and maintain security logs.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development patterns
- **UI Library**: shadcn/ui components built on Radix UI primitives for accessible, customizable interface elements
- **Styling**: Tailwind CSS with CSS variables for consistent theming and responsive design
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management with built-in caching and synchronization
- **Form Handling**: React Hook Form with Zod validation for robust form management and validation
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework for RESTful API endpoints
- **Language**: TypeScript with ES modules for modern JavaScript features
- **API Design**: REST architecture with structured error handling and request logging middleware
- **Data Storage**: In-memory storage with fallback to PostgreSQL via Drizzle ORM
- **Schema Validation**: Zod for runtime type checking and API request validation

### Data Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect for type-safe database operations
- **Database**: PostgreSQL (configured via Neon serverless) with migration support
- **Schema**: Centralized schema definitions shared between client and server
- **Offline Support**: Local storage persistence for offline-first functionality

### Key Features Architecture
- **Offline-First Design**: Local storage fallback with automatic synchronization when connection is restored
- **Mobile-Optimized**: Progressive Web App features with responsive design for mobile devices
- **Real-time Updates**: Automatic data fetching and cache invalidation for live visitor status
- **Form Validation**: Client-side and server-side validation using shared Zod schemas
- **Error Handling**: Comprehensive error boundaries and user feedback through toast notifications

### Development Architecture
- **Monorepo Structure**: Shared types and schemas between client and server directories
- **Hot Reload**: Vite development server with Express middleware integration
- **Type Safety**: End-to-end TypeScript with strict configuration
- **Path Aliases**: Configured import aliases for clean code organization
- **Build Process**: Separate client and server builds with optimized production output

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL database connection for cloud deployment
- **drizzle-orm**: Type-safe ORM for database operations with PostgreSQL support
- **@tanstack/react-query**: Server state management with caching and synchronization
- **react-hook-form**: Form state management with performance optimization
- **@hookform/resolvers**: Integration between React Hook Form and Zod validation

### UI Component Libraries
- **@radix-ui/react-***: Comprehensive collection of unstyled, accessible UI primitives
- **lucide-react**: Modern icon library with React components
- **class-variance-authority**: Utility for creating component variants with Tailwind
- **tailwindcss**: Utility-first CSS framework for rapid UI development

### Development Tools
- **tsx**: TypeScript execution environment for development server
- **vite**: Modern build tool with fast HMR and optimized bundling
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay for Replit environment
- **@replit/vite-plugin-cartographer**: Replit-specific development tooling

### Utility Libraries
- **zod**: Schema validation library for runtime type checking
- **date-fns**: Modern date utility library for time formatting
- **clsx**: Utility for conditional CSS class names
- **nanoid**: Secure URL-friendly unique ID generator