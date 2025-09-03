# ATS Resume Checker

## Overview

This is a full-stack web application that provides Applicant Tracking System (ATS) compatibility analysis for resumes. Users can upload resume files (PDF, DOC, DOCX) and receive comprehensive feedback on formatting, keyword optimization, content quality, and impact scoring. The application features a modern React frontend with shadcn/ui components and an Express.js backend with PostgreSQL database integration using Drizzle ORM.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for fast development and building
- **UI Library**: shadcn/ui components built on Radix UI primitives for accessibility and consistency
- **Styling**: Tailwind CSS with CSS variables for theming support (light/dark modes)
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **File Handling**: React Dropzone for drag-and-drop file uploads with type validation

### Backend Architecture
- **Framework**: Express.js with TypeScript for type safety
- **File Processing**: Multer for multipart form handling with memory storage and file type validation
- **Development Server**: Custom Vite integration for hot module replacement in development
- **Error Handling**: Centralized error middleware with structured error responses
- **Logging**: Request/response logging with duration tracking for API endpoints

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Connection**: Neon Database serverless PostgreSQL for cloud deployment
- **Schema Management**: Drizzle Kit for database migrations and schema evolution
- **Session Storage**: PostgreSQL session store for user session management
- **Fallback Storage**: In-memory storage implementation for development/testing

### Database Schema Design
- **Users Table**: Core user information with premium status tracking
- **Resume Analyses Table**: Comprehensive analysis results with JSON fields for complex data structures
- **Score Components**: Separate scoring for overall, format, keywords, content, and impact metrics
- **Recommendations**: Structured JSON storage for high/medium priority improvement suggestions

### Authentication and Authorization
- **Session-based Authentication**: PostgreSQL session storage with connect-pg-simple
- **User Management**: Basic user creation and retrieval with email-based lookup
- **Premium Features**: Boolean flag system for feature gating

### Resume Analysis Engine
- **File Processing**: Multi-format support (PDF, DOC, DOCX) with MIME type validation
- **Scoring Algorithm**: Multi-dimensional analysis covering format, keywords, content, and impact
- **Keyword Analysis**: Industry keyword matching with missing keyword identification
- **Recommendation System**: Tiered suggestions (high/medium priority) with actionable improvements
- **ATS Compatibility**: Format and structure analysis for applicant tracking system optimization

### API Design
- **RESTful Endpoints**: Clean API structure with consistent response formats
- **File Upload Handling**: Multipart form data processing with size and type restrictions
- **Error Responses**: Structured error messages with appropriate HTTP status codes
- **Request Logging**: Comprehensive logging for debugging and monitoring

### Performance Optimizations
- **Query Caching**: TanStack Query for client-side caching and background updates
- **File Size Limits**: 10MB upload limit to prevent server overload
- **Memory Management**: Memory-based file storage for temporary processing
- **Build Optimization**: Vite bundling with tree shaking and code splitting

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL driver for Neon Database
- **drizzle-orm**: Type-safe ORM with PostgreSQL dialect support
- **express**: Web application framework for Node.js
- **react**: Frontend UI library with TypeScript support
- **@tanstack/react-query**: Server state management and caching

### UI and Styling
- **@radix-ui/***: Comprehensive set of accessible UI primitives
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Type-safe variant API for styling
- **clsx**: Conditional className utility

### File and Form Handling
- **multer**: Multipart form data handling for file uploads
- **react-dropzone**: Drag and drop file upload component
- **@hookform/resolvers**: Form validation with various schema validators

### Development and Build Tools
- **vite**: Fast build tool and development server
- **typescript**: Static type checking
- **esbuild**: Fast JavaScript bundler for production builds
- **drizzle-kit**: Database migration and introspection tools

### Utilities and Helpers
- **date-fns**: Date manipulation and formatting library
- **nanoid**: URL-safe unique string ID generator
- **cmdk**: Command palette component for search interfaces
- **wouter**: Minimalist routing library for React

### Database and Session Management
- **connect-pg-simple**: PostgreSQL session store for Express sessions
- **drizzle-zod**: Zod schema integration for Drizzle ORM validation