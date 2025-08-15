# AI Agent Instructions for Market Project

## Project Architecture

This project consists of two main components:

1. **FastAPI Backend** (`03_python_fastapi_project/`)
   - SQLAlchemy ORM with async SQLite database
   - Modular router structure for users and products
   - CORS enabled for Vue.js frontend integration
   - Key files:
     - `main.py`: Application entry point with CORS configuration
     - `database.py`: Database models and connection setup
     - `routers/products.py`: Product CRUD endpoints
     - `schemas.py`: Pydantic models for request/response validation

2. **Vue.js Frontend** (`04_market/`)
   - Vue 3 with TypeScript and Vite
   - Pinia for state management
   - Dark theme with responsive design
   - Key files:
     - `src/components/ProductManager.vue`: Main product management interface
     - `src/stores/products.ts`: Pinia store for product state management
     - `src/App.vue`: Root component with layout structure

## Development Workflow

### Backend (FastAPI)
```bash
cd 03_python_fastapi_project
uv sync  # Install dependencies
uv run uvicorn main:app --reload  # Start dev server
```
- Backend runs on `http://localhost:8000`
- Auto-creates SQLite database file `app.db`

### Frontend (Vue.js)
```bash
cd 04_market
npm install
npm run dev
```
- Frontend runs on `http://localhost:5173`
- Auto-reloads on file changes

## Key Integration Points

1. **API Communication**
   - Frontend makes requests to `http://localhost:8000`
   - CORS configured in `main.py` to allow frontend origin
   - Product interface shared between frontend types and backend schemas

2. **State Management**
   - Pinia store (`products.ts`) handles all API interactions
   - Components use `storeToRefs` for reactive state access
   - Error handling centralized in store actions

## Project-Specific Patterns

1. **Form Handling**
   - Edit forms maintain local state via `ref`
   - Submit only changed fields (see `handleUpdate` in `ProductManager.vue`)
   - Validation happens on both frontend and backend

2. **Styling Conventions**
   - Dark theme with translucent overlays
   - Consistent color variables for status indicators
   - Grid-based responsive layout with CSS Grid
   - BEM-like class naming

3. **Error Handling**
   - Backend: HTTP exceptions with detail messages
   - Frontend: Store error state with user-friendly display
   - Network errors handled gracefully

4. **Data Flow**
   - Unidirectional data flow through Pinia store
   - Component local state for form editing
   - Optimistic updates with error rollback

## Common Tasks

### Adding a New Product Field
1. Add field to `Product` model in `database.py`
2. Update schemas in `schemas.py`
3. Add field to interface in `products.ts`
4. Update form in `ProductManager.vue`

### Modifying Product Display
1. Find the product card template in `ProductManager.vue`
2. Styles are scoped and follow dark theme variables
3. Grid layout adjusts automatically

### Adding New API Endpoints
1. Add route handler in `routers/products.py`
2. Create schema in `schemas.py` if needed
3. Add corresponding action in `products.ts` store
4. Implement UI in Vue components
