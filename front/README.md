## Project Structure

### `src/` Directory Overview

- **`components/`** - Reusable React components organized by category
    - `domain/` - Domain-specific components (ActivityItem, ActivityLog, CriteriaGrid, CriterionCard, CriterionModal, StatCard)
    - `layouts/` - Layout wrapper components (AppLayout, Header, Sidebar)
    - `ui/` - Generic UI components (buttons, inputs, modals, etc.)

- **`context/`** - React Context providers for global state management
    - `AuthContext.jsx` - Authentication state and user information
    - `LayoutContext.jsx` - Layout-related state (sidebar toggle, themes, etc.)

- **`pages/`** - Full-page components that correspond to routes
    - `Dashboard.jsx` - Main dashboard page

- **`services/`** - API and external service integrations
    - `Active Criteria.js` - Criteria-related API calls and business logic

- **`hooks/`** - Custom React hooks for reusable logic

- **`lib/`** - Utility libraries and helpers
    - `tests/` - Tests for library functions

- **`utils/`** - Standalone utility functions (formatting, validation, etc.)

- **`data/`** - Static data and mock data files
    - `activities.json` - Activity data
    - `data.json` - Mock/sample data

- **`features/`** - Feature-specific logic and state management

## For further information: https://blog.webdevsimplified.com/2022-07/react-folder-structure/

- We are using `advanced folder structure`

## Env file

- We are using `.env` file to store environment variables and you have to define

* `VITE_USE_API` with value `true` or `false`
* `VITE_API_URL` with backend url
