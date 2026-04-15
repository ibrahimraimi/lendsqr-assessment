# Lendsqr Frontend Assessment

A responsive user management dashboard built for the Lendsqr engineering assessment. This project demonstrates modern frontend engineering practices, including client side data persistence, state management, and a scalable CSS architecture.

## Evolution & Architecture

This application was engineered with a focus on **performance**, **scalability**, and **user experience**. 

### Key Technical Decisions
- **Next.js & React 19**: Leveraging the latest App Router architecture for optimized routing and server/client component separation.
- **Client-Side Persistence (IndexedDB)**: To satisfy the requirement for a real-world data experience without a backend, the application utilizes **IndexedDB** (`idb`). This provides persistent state across sessions and handles large datasets (10,000+ records) with near-zero latency.
- **SCSS Architecture**: A bespoke SCSS design system using a modular 7-1 pattern with CSS variables, mixins, and BEM (Block Element Modifier) convention for maintainable and predictable styling.
- **Responsive Engineering**: Implemented a fluid layout that adapts from 5K monitors down to mobile devices, featuring a responsive sidebar that collapses to an icon-only view on tablets and high-density touch targets for mobile users.

## Core Features

- **User Dashboard**: Realtime statistics summaries for total users, active users, and financial metrics.
- **Filtering**: A multi-criteria filter system allowing users to search by Organization, Username, Email, Phone, Date, and Status.
- **User Management**: Detailed table views with status badges, action menus (View, Blacklist, Activate), and custom pagination.
- **User Detail Profiles**: Comprehensive 360-degree view of user records, including personal information, education, socials, and guarantor details.
- **Empty States & UX Polish**: Custom-styled branded scrollbars, skeleton loaders (simulated via IndexedDB latency), and clear empty-state messaging for filtered results.

## Technical Stack

- **Framework**: React with Next.js
- **Language**: TypeScript
- **Styling**: Sass (SCSS)
- **Storage**: IndexedDB (via `idb` library)
- **Testing**: Vitest, React Testing Library
- **Tooling**: Biome (Linting & Formatting)

## Getting Started

### Prerequisites
- Node.js (v22 or higher)
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/ibrahimraimi/lendsqr-assessment.git
   cd lendsqr-assessment
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Testing

This project includes a comprehensive suite of tests covering business logic, UI components, and complex interaction flows.

- **Unit Tests**: Verification of data persistence (IndexedDB), API wrappers, and utility logic.
- **Component Tests**: Isolated testing of UI elements (Table, Inputs, Dropdowns) ensuring proper rendering and accessibility.
- **Integration Tests**: Verification of state management and filtering logic within the `UserContext`.

To run the full test suite:
```bash
npm run test
```

## Development Workflow

- **Linting & Formatting**: This project uses Biome for lightning-fast code quality checks.
  ```bash
  npm run lint    # Check for issues
  npm run format  # Auto-fix formatting
  ```
- **Seeding**: On first load, the application will automatically seed the IndexedDB instance with initial mock data from the local data store.
