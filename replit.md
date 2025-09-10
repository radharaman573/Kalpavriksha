# Kalpavriksha Education Management Platform

## Overview

Kalpavriksha is a comprehensive education management platform designed to serve students, teachers, parents, and principals through a unified ecosystem. The platform combines traditional education management features with innovative gamification elements, using a nature-themed "Growth Tree" metaphor to visualize progress and achievements. Built as a modern web application, it features role-based access control, real-time attendance tracking with AI-powered capabilities, curriculum management, and extensive communication tools.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

**Frontend Architecture**: React-based single-page application using TypeScript and Vite for development tooling. The UI is built with shadcn/ui components and Radix UI primitives, styled with Tailwind CSS following a nature-themed design system. The application uses a role-based routing system that dynamically renders different interfaces for students, teachers, parents, and principals.

**Component Structure**: The frontend follows a modular component architecture with reusable UI components for core features like attendance tracking, curriculum modules, announcements, analytics, and messaging. Components are organized into logical groups with separate example components for development and testing.

**State Management**: Uses React Query (TanStack Query) for server state management with custom query functions for API communication. Local state is managed through React hooks with a centralized query client configuration.

**Backend Architecture**: Express.js server with TypeScript, following a modular route structure. The server includes middleware for request logging, error handling, and development-specific features like Vite integration for hot reloading.

**Database Design**: PostgreSQL database using Drizzle ORM for type-safe database operations. The schema includes comprehensive tables for users, students, teachers, classes, attendance, curriculum modules, achievements, announcements, and progress tracking. Relationships are established between entities to support the multi-role system.

**Authentication & Authorization**: Role-based access control system supporting four distinct user types (student, teacher, parent, principal) with different permission levels and interface customizations for each role.

**Theming System**: Comprehensive dark/light theme support with CSS custom properties and automatic system preference detection. The theme system includes nature-inspired color palettes with deep forest greens, sage accents, and warm neutral backgrounds.

**Design System**: Consistent spacing using Tailwind's utility classes, typography hierarchy with Inter for body text and Poppins for headings, and nature-themed visual elements throughout the interface including tree growth metaphors and leaf-shaped badges.

## External Dependencies

**Database**: Neon PostgreSQL serverless database with connection pooling and WebSocket support for real-time features.

**UI Framework**: Radix UI primitives for accessible, unstyled components with shadcn/ui for pre-styled implementations.

**Styling**: Tailwind CSS for utility-first styling with PostCSS for processing and Autoprefixer for cross-browser compatibility.

**Development Tools**: Vite for fast development and building, TypeScript for type safety, ESBuild for production bundling.

**Fonts**: Google Fonts integration for Inter (body text), Poppins (headings), and Caveat (decorative elements).

**Session Management**: Express sessions with PostgreSQL storage using connect-pg-simple for persistent session data.

**Date Handling**: date-fns library for comprehensive date manipulation and formatting throughout the application.

**Validation**: Zod schema validation integrated with Drizzle ORM for type-safe database operations and form validation.