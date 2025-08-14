# Dashboard de Consultoría Estratégica

## Overview

This is a professional, responsive web application featuring a comprehensive consulting dashboard designed for specialist performance analysis. The application provides detailed insights into business metrics including revenue analysis, specialist comparison, case management, and prospect quality tracking. Built specifically for Spanish consulting firms, it presents January-August 2025 data with Power BI-inspired design aesthetics. The application follows modern full-stack architecture with real-time data integration and professional presentation standards.

## Recent Changes (August 2025)

- **Data Integrity Correction (Latest)**: Fixed Christina Pérez revenue calculations from incorrect 218k to accurate 198,460 based on real Excel data. Eliminated all LinkedIn references in AI components, replacing with authentic Meta Ads data from Excel sources
- **Migration Completion**: Successfully completed migration from Replit Agent to standard Replit environment with full dependency installation, workflow setup, and data validation
- **Period Filter Enhancement**: Updated period filter in Source Leads section to display individual months (Enero-Agosto 2025) instead of years for more granular analysis
- **Navigation Cleanup**: Removed redundant horizontal navigation buttons from breadcrumb area to reduce visual clutter, keeping only current section display with icon and description
- **Visual Simplification**: Streamlined interface to reduce visual clutter and improve usability
  - Condensed executive summary to essential insights only
  - Simplified filter controls into single compact row
  - Reduced metric cards to 4 key indicators with cleaner design
  - Minimized chart sections, keeping only essential revenue and cases analysis
  - Compressed navigation and breadcrumbs for better space utilization
  - Streamlined header by removing redundant elements
  - Limited alerts to critical items only
- **Strategic Focus Implementation (Latest)**: Rebuilt analytics to focus on data pipeline automation, removed redundant UI controls, and created strategic proposal emphasizing systematization over complex AI - addressing real business needs for data standardization and process automation
- **Real Data Implementation**: Completely rebuilt AI analytics components to use only authentic Excel data - removed all synthetic insights and replaced with calculations from actual specialist performance, lead sources, and revenue data
- **Department Correction**: Fixed all specialists to display "Intake" department instead of varied departments (Strategic Consulting, Market Analysis, etc.) for consistent presentation
- **Migration to Replit Environment**: Successfully migrated project from Replit Agent to standard Replit environment with full Node.js dependency installation and workflow setup
- **Chart Label Updates**: Updated chart title from "Nuevos Casos por Mes" to "Consultas por Mes" for better clarity
- **Source Leads Integration**: Added comprehensive ROI analysis module with lead conversion tracking, cost analysis, and performance metrics from Excel data source (27 sources, 673 total leads)
- **Navigation Enhancement**: Added "Source Leads" and "Intakes" navigation buttons, replacing previous "Datos Excel" with more intuitive naming
- **ROI KPIs Implementation**: Implemented key performance indicators including overall ROI, net profit, lead-to-consultation rates, and attendance tracking with professional data visualization
- **Professional Data Integration**: Implemented comprehensive data structure for Spanish consulting specialists with realistic metrics including revenue, cases, attendance rates, prospect quality, and client satisfaction scores
- **Specialist Comparison Module**: Created detailed comparison table with performance rankings, trend analysis, and monthly evolution tracking
- **Enhanced UI/UX**: Upgraded to Power BI-inspired design with professional color scheme, gradients, and interactive elements
- **Real-time Data API**: Developed backend APIs for dashboard summary and specialist comparison with automatic data generation
- **Advanced Filtering**: Implemented sophisticated filter controls with specialist selection, period analysis, and prospect quality thresholds
- **Professional Header**: Enhanced header with company branding, system status indicators, and executive user profile

## User Preferences

Preferred communication style: Simple, everyday language.
Interface design preference: Clean, uncluttered layouts that prioritize essential information over comprehensive features.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development patterns
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, accessible UI components
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Build Tool**: Vite for fast development and optimized production builds
- **Component Design**: Modular component architecture with reusable UI components following atomic design principles

### Backend Architecture
- **Runtime**: Node.js with Express.js framework for RESTful API development
- **Language**: TypeScript for consistent type safety across the entire stack
- **Development**: Hot module replacement and development middleware integration with Vite
- **Storage Interface**: Abstracted storage layer with in-memory implementation for development, designed to be easily replaceable with persistent storage solutions

### Data Storage Solutions
- **Database ORM**: Drizzle ORM configured for PostgreSQL with schema-first approach
- **Schema Management**: Centralized schema definitions in TypeScript with Zod validation
- **Development Storage**: In-memory storage implementation for rapid prototyping
- **Migration Support**: Drizzle Kit for database schema migrations and management
- **Connection**: Neon Database serverless PostgreSQL integration ready for production

### Authentication and Authorization
- **Session Management**: Express session handling with PostgreSQL session store integration
- **User Schema**: Basic user authentication schema with username/password authentication
- **Validation**: Zod schemas for input validation and type safety

### External Dependencies
- **Database**: Neon Database serverless PostgreSQL for production data storage
- **UI Components**: Radix UI primitives for accessible, unstyled component foundations
- **Validation**: Zod for runtime type checking and schema validation
- **Form Handling**: React Hook Form with resolver integration for form state management
- **Date Utilities**: date-fns for date manipulation and formatting
- **Icons**: Lucide React for consistent iconography
- **Charts**: Ready for chart library integration (placeholders currently implemented)
- **Development Tools**: ESBuild for fast bundling and TypeScript compilation

The application is structured as a monorepo with shared schemas and types, enabling type-safe communication between frontend and backend. The dashboard displays business metrics through interactive cards and chart placeholders, with filtering capabilities and responsive design for mobile and desktop use.