# Finance Dashboard

A comprehensive finance dashboard built with React, Vite, Tailwind CSS, Recharts, and Zustand. Features a refined luxury-dark aesthetic with gold accents, glass-morphism cards, and tight grid layouts.

## Overview

This application provides a complete financial management interface with dashboard views, transaction management, and insightful analytics. It includes role-based access control (viewer/admin), persistent localStorage storage, and export functionality.

## Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with custom design system
- **Charts**: Recharts
- **State Management**: Zustand with persistence
- **Icons**: Lucide React
- **Utilities**: date-fns, clsx

## Features

- **Dashboard**: Summary cards with key metrics, balance trend chart, and spending breakdown pie chart
- **Transactions**: Full CRUD operations for transactions with advanced filtering, sorting, and pagination
- **Insights**: Comprehensive analytics including spending patterns, income sources, and comparative analysis
- **Role-Based Access**: Viewer mode (read-only) and Admin mode (full access)
- **Export Functionality**: CSV and JSON export of filtered transactions
- **Responsive Design**: Mobile-first approach with adaptive layouts
- **Dark Mode**: Persistent theme switching (currently optimized for dark mode)

## Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:5173](http://localhost:5173) in your browser

## Usage

### Role Switching
- Use the role selector in the sidebar to switch between 'Viewer' and 'Admin' modes
- Viewer mode provides read-only access to all features
- Admin mode enables transaction creation, editing, and deletion

### Navigation
- **Dashboard**: Overview of financial health with charts and summary cards
- **Transactions**: Manage and filter your transaction history
- **Insights**: Detailed analytics and spending insights

### Transaction Management (Admin Only)
- Add new transactions using the "Add Transaction" button
- Edit existing transactions by clicking the edit icon
- Delete transactions with confirmation dialog
- Filter and sort transactions using the comprehensive filter controls

### Exporting Data
- Filter transactions as desired
- Use "Export CSV" or "Export JSON" buttons to download filtered data

## Design Decisions

### Aesthetic
- **Luxury Dark Theme**: Deep navy/obsidian backgrounds with gold accents
- **Typography**: Sora for display text, DM Mono for numbers
- **Glass Morphism**: Subtle backdrop blur effects on cards
- **Color Palette**: Custom obsidian, gold, emerald, and rose colors

### State Management
- **Zustand**: Lightweight and simple state management with built-in persistence
- **Single Source of Truth**: All state centralized in one store
- **LocalStorage Persistence**: Transactions and role preferences saved locally

### Architecture
- **Component Composition**: Modular, reusable components
- **Custom Hooks**: Encapsulated logic for filtered transactions
- **Utility Functions**: Separated formatting and analytics logic

## Folder Structure

```
finance-dashboard/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── layout/          # Layout components (Sidebar, Topbar, Layout)
│   │   ├── dashboard/       # Dashboard-specific components
│   │   ├── transactions/    # Transaction management components
│   │   ├── insights/        # Analytics and insights components
│   │   ├── pages/           # Page wrapper components
│   │   └── ui/              # Reusable UI primitives
│   ├── store/               # Zustand store configuration
│   ├── data/                # Mock data and constants
│   ├── utils/               # Formatting and analytics utilities
│   ├── hooks/               # Custom React hooks
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── tailwind.config.js
├── vite.config.js
├── package.json
└── README.md
```

## Known Limitations

- Mock data only (no real backend integration)
- Dark mode toggle is present but optimized for dark theme
- Export functionality uses browser download APIs
- No real-time data synchronization
- Pagination limited to client-side implementation

## Assumptions

- All amounts are in INR (Indian Rupees)
- Date formats follow Indian locale conventions
- 6-month data window for analytics
- 30% of transactions are income by default
- Admin role has full access, viewer is read-only

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
