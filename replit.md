# Auto-Tite E-commerce Application

## Overview

This is a full-stack e-commerce application for selling the patented Auto-Tite professional tool. The application features a React frontend with a Node.js/Express backend, designed to showcase and sell a single high-value industrial tool to professional users. The system includes product management, shopping cart functionality, secure payment processing through Stripe, and customer inquiry handling.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **UI Library**: Radix UI components with shadcn/ui design system
- **Styling**: Tailwind CSS with custom design tokens following industrial/professional themes
- **State Management**: TanStack Query for server state, React hooks for local state
- **Theme System**: Custom light/dark mode toggle with CSS variables

### Backend Architecture
- **Runtime**: Node.js with Express.js server
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API endpoints under `/api` prefix
- **Session Management**: Express sessions with PostgreSQL storage
- **Error Handling**: Centralized error middleware with structured error responses
- **Build System**: Vite for frontend bundling, esbuild for backend compilation

### Data Storage Solutions
- **Database**: PostgreSQL with Neon serverless hosting
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for migrations and schema evolution
- **Data Models**: 
  - Products with inventory tracking and availability checking
  - Orders with comprehensive shipping and payment details
  - Contact inquiries for customer support
  - Users for potential future authentication

### Authentication and Authorization
- **Current State**: Basic session-based structure in place
- **Future Ready**: User schema and session storage configured for authentication expansion
- **Security**: CORS configuration and input validation with Zod schemas

### Payment Processing
- **Provider**: Stripe integration for secure payment processing
- **Implementation**: One-time payments with payment intents
- **Security**: Server-side total calculation, metadata tracking for orders
- **3D Secure**: Support for Strong Customer Authentication (SCA) compliance

## External Dependencies

### Payment Services
- **Stripe**: Payment processing with React Stripe.js integration
- **Configuration**: Requires `STRIPE_SECRET_KEY` and `VITE_STRIPE_PUBLIC_KEY`

### Database and Storage
- **Neon Database**: Serverless PostgreSQL hosting
- **Connection**: Configured via `DATABASE_URL` environment variable

### UI and Design
- **Radix UI**: Accessible component primitives for form controls, dialogs, and navigation
- **Lucide React**: Icon library for consistent iconography
- **Google Fonts**: Inter font family for professional typography

### Development Tools
- **Vite**: Frontend build tool with HMR and plugin ecosystem
- **Replit Integration**: Development environment plugins for error handling and debugging
- **TypeScript**: Full type safety across frontend and backend with shared schema types

### Form Handling and Validation
- **React Hook Form**: Form state management with performance optimization
- **Zod**: Runtime type validation for API endpoints and form data
- **Hookform Resolvers**: Integration between React Hook Form and Zod validation

### Utility Libraries
- **date-fns**: Date formatting and manipulation
- **clsx/tailwind-merge**: Conditional CSS class handling
- **nanoid**: Unique ID generation for orders and entities