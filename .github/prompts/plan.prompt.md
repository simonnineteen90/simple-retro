# Simple Retro Board Implementation Plan

## Problem Statement
Create a simple retro board application to be used as part of agile ceremonies. The application should provide a three-column interface (To Do, Active, Completed) where users can create, edit, vote on, and move cards between columns.

## Proposed Approach
Build a full-stack application with:
- **Backend**: Node.js 22 with ES6+ syntax, Express server, JSON file storage
- **Frontend**: React with modern tooling (Vite), drag-and-drop functionality
- **Testing**: Vitest for unit tests
- **Architecture**: RESTful API with functional programming patterns

## Key Features Required
1. Three-column UI (To Do, Active, Completed)
2. Add cards to any column via plus buttons
3. Editable cards with text content and submit functionality
4. Voting system with vote counts displayed on cards
5. Column sorting by vote count (highest first)
6. Drag-and-drop between columns
7. Data persistence across server restarts

## Technical Decisions
- **Data Storage**: JSON file for simplicity and persistence
- **Frontend Framework**: React for component-based UI
- **Styling**: CSS modules or styled-components for clean separation
- **Drag & Drop**: react-beautiful-dnd for accessibility and smooth UX
- **Build Tool**: Vite for fast development and modern bundling
- **API Design**: RESTful endpoints with proper HTTP methods

## Data Model
```javascript
// Card schema
{
  id: string,           // UUID for unique identification
  text: string,         // Card content/description
  column: string,       // 'todo' | 'active' | 'completed'
  votes: number,        // Vote count for sorting
  createdAt: string,    // ISO timestamp
  updatedAt: string     // ISO timestamp
}

// Board state schema
{
  cards: Card[],        // Array of all cards
  lastModified: string  // ISO timestamp for data integrity
}
```

## API Endpoints

### GET /api/cards
- **Purpose**: Retrieve all cards
- **Response**: `{ success: boolean, data: Card[], timestamp: string }`
- **Status**: 200 OK

### POST /api/cards
- **Purpose**: Create a new card
- **Body**: `{ text: string, column: string }`
- **Response**: `{ success: boolean, data: Card }`
- **Validation**: text (required, 1-500 chars), column (enum: todo/active/completed)
- **Status**: 201 Created, 400 Bad Request

### PUT /api/cards/:id
- **Purpose**: Update existing card (text or column)
- **Body**: `{ text?: string, column?: string }`
- **Response**: `{ success: boolean, data: Card }`
- **Status**: 200 OK, 404 Not Found, 400 Bad Request

### POST /api/cards/:id/vote
- **Purpose**: Increment vote count for a card
- **Response**: `{ success: boolean, data: Card }`
- **Status**: 200 OK, 404 Not Found

### DELETE /api/cards/:id/vote
- **Purpose**: Decrement vote count for a card (minimum 0)
- **Response**: `{ success: boolean, data: Card }`
- **Status**: 200 OK, 404 Not Found

### DELETE /api/cards/:id
- **Purpose**: Delete a card
- **Response**: `{ success: boolean, message: string }`
- **Status**: 200 OK, 404 Not Found

## React Frontend Architecture

### Key Components
```javascript
// App.jsx - Main application container
function App() {
  // State management for all cards
  // API integration hooks
  // Drag and drop context provider
}

// Board.jsx - Three-column layout
function Board({ cards, onCardUpdate, onCardCreate, onCardDelete }) {
  // Column rendering logic
  // Drag and drop handlers
  // Card sorting by votes within each column
}

// Column.jsx - Individual column (To Do, Active, Completed)
function Column({ title, cards, columnId, onCardCreate, onCardUpdate, onCardDelete }) {
  // Add card functionality
  // Card list rendering
  // Drop zone for drag and drop
}

// Card.jsx - Individual card component
function Card({ card, onUpdate, onDelete, onVote }) {
  // Edit/display mode toggle
  // Text editing with validation
  // Vote buttons and display
  // Drag handle
}

// AddCardForm.jsx - Form for creating new cards
function AddCardForm({ columnId, onSubmit, onCancel }) {
  // Form state management
  // Input validation
  // Submit/cancel handlers
}
```

### Key Frontend Functions

#### API Integration (api.js)
```javascript
// Base API configuration
const API_BASE = 'http://localhost:3000/api';

// Fetch all cards with error handling
export async function fetchCards() {
  // GET /api/cards with loading states
}

// Create new card with optimistic updates
export async function createCard(cardData) {
  // POST /api/cards with validation
}

// Update card (text or column change)
export async function updateCard(id, updates) {
  // PUT /api/cards/:id with optimistic updates
}

// Vote operations with immediate UI feedback
export async function voteCard(id, increment = true) {
  // POST/DELETE /api/cards/:id/vote
}

// Delete card with confirmation
export async function deleteCard(id) {
  // DELETE /api/cards/:id
}
```

#### Custom Hooks (hooks.js)
```javascript
// Main data management hook
export function useCards() {
  // Fetch cards on mount
  // Local state with server sync
  // Optimistic updates for better UX
  // Error handling and retry logic
}

// Drag and drop logic hook
export function useDragAndDrop(cards, onCardUpdate) {
  // react-beautiful-dnd integration
  // Column change handling
  // Reorder within columns
  // Optimistic updates during drag
}

// Card editing state hook
export function useCardEdit(initialText) {
  // Edit mode toggle
  // Text input validation
  // Save/cancel logic with escape handling
}
```

#### Utility Functions (utils.js)
```javascript
// Sort cards by vote count (descending)
export function sortCardsByVotes(cards) {
  // Pure function for consistent sorting
}

// Group cards by column
export function groupCardsByColumn(cards) {
  // Returns { todo: [], active: [], completed: [] }
}

// Generate unique IDs for new cards
export function generateCardId() {
  // UUID v4 generation
}

// Validate card data
export function validateCardText(text) {
  // Length and content validation
  // Return { isValid: boolean, error?: string }
}

// Format timestamps for display
export function formatTimestamp(timestamp) {
  // Human-readable date formatting
}
```

## Implementation Todos

### Backend Setup & Core
#### Project Structure
- Initialize Node.js 22 project with ES6 modules (`package.json` with `"type": "module"`)
- Set up Express server with middleware (CORS, body-parser, error handling)
- Create folder structure: `/src/routes`, `/src/utils`, `/src/middleware`, `/data`
- Configure development scripts and environment variables

#### Data Layer
- Implement `dataStore.js` utility for JSON file operations
- Create `cardModel.js` with validation and business logic
- Add file locking mechanism for concurrent access safety
- Implement data backup and recovery functionality

#### API Implementation
- Create `/api/cards` route handler with full CRUD operations
- Add request validation middleware using Joi or similar
- Implement error handling middleware with proper HTTP status codes
- Add logging middleware for debugging and monitoring
- Create API documentation with example requests/responses

#### Backend Testing
- Set up Vitest configuration for Node.js testing
- Write unit tests for data store operations
- Create integration tests for all API endpoints
- Add test fixtures and mock data
- Test error handling and edge cases

### Frontend Setup & Architecture
#### Project Foundation
- Initialize React app with Vite (`npm create vite@latest`)
- Configure absolute imports and path aliases
- Set up CSS modules with component-scoped styles
- Install dependencies: react-beautiful-dnd, uuid, date-fns
- Configure ESLint and Prettier for consistent code style

#### Component Architecture
- Create base `App.jsx` with routing and global state
- Implement `Board.jsx` as main layout container
- Build `Column.jsx` for individual column management
- Develop `Card.jsx` with inline editing capabilities
- Create `AddCardForm.jsx` for new card creation
- Add common UI components (`Button.jsx`, `Modal.jsx`, `LoadingSpinner.jsx`)

### Core Features Implementation
#### Card Management
- Implement CRUD operations with optimistic updates
- Add inline editing with auto-save on blur/enter
- Create card validation with character limits and required fields
- Add card deletion with confirmation modal
- Implement undo functionality for accidental changes

#### Voting System
- Add vote buttons with immediate visual feedback
- Implement vote increment/decrement with API sync
- Add vote count display with formatting (1, 2, 3... 10+)
- Create voting animation and micro-interactions
- Add vote history tracking (optional enhancement)

#### Drag and Drop
- Integrate react-beautiful-dnd with custom styling
- Implement column-to-column card movement
- Add visual feedback during drag operations
- Handle drag cancellation and error states
- Ensure accessibility compliance for keyboard navigation

#### API Integration
- Create `api.js` service layer with fetch wrappers
- Implement error boundary for API failures
- Add retry logic for failed requests
- Create loading states for all async operations
- Add offline detection and queue failed operations

### Testing & Quality Assurance
#### Frontend Testing
- Configure Vitest for React component testing
- Write unit tests for all custom hooks
- Create component tests with React Testing Library
- Add integration tests for API interactions
- Test drag-and-drop functionality and edge cases

#### End-to-End Testing
- Set up basic E2E test with Playwright (optional)
- Test complete user workflows
- Verify data persistence across sessions
- Test responsive design on different screen sizes
- Validate accessibility with screen readers

### Polish & Production Readiness
#### Performance Optimization
- Implement React.memo for expensive components
- Add debouncing for text input and API calls
- Optimize bundle size with code splitting
- Add service worker for offline capability (optional)
- Implement virtual scrolling for large card lists (if needed)

#### User Experience
- Add responsive breakpoints for mobile/tablet/desktop
- Implement loading skeletons and smooth transitions
- Add keyboard shortcuts for power users
- Create helpful empty states and onboarding
- Add dark mode toggle (optional enhancement)

#### Documentation & Deployment
- Write comprehensive README with setup instructions
- Document API endpoints with request/response examples
- Add code comments for complex business logic
- Create deployment guide for common platforms
- Set up environment-specific configurations

## Folder Structure
```
simple-retro/
├── server/
│   ├── src/
│   │   ├── routes/
│   │   │   ├── cards.js        # Card CRUD operations
│   │   │   └── index.js        # Route aggregation
│   │   ├── models/
│   │   │   └── cardModel.js    # Card validation and business logic
│   │   ├── utils/
│   │   │   ├── dataStore.js    # JSON file operations
│   │   │   ├── validation.js   # Request validation schemas
│   │   │   └── logger.js       # Logging utility
│   │   ├── middleware/
│   │   │   ├── errorHandler.js # Global error handling
│   │   │   ├── validator.js    # Request validation middleware
│   │   │   └── cors.js         # CORS configuration
│   │   └── server.js           # Express app entry point
│   ├── data/
│   │   ├── cards.json          # Main data file
│   │   └── backup/             # Data backups
│   ├── tests/
│   │   ├── unit/               # Unit tests
│   │   ├── integration/        # API integration tests
│   │   └── fixtures/           # Test data
│   ├── package.json
│   └── vitest.config.js
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Board/
│   │   │   │   ├── Board.jsx
│   │   │   │   └── Board.module.css
│   │   │   ├── Column/
│   │   │   │   ├── Column.jsx
│   │   │   │   └── Column.module.css
│   │   │   ├── Card/
│   │   │   │   ├── Card.jsx
│   │   │   │   └── Card.module.css
│   │   │   ├── AddCardForm/
│   │   │   │   ├── AddCardForm.jsx
│   │   │   │   └── AddCardForm.module.css
│   │   │   └── common/          # Reusable UI components
│   │   ├── hooks/
│   │   │   ├── useCards.js      # Main data management
│   │   │   ├── useDragDrop.js   # Drag and drop logic
│   │   │   └── useCardEdit.js   # Card editing state
│   │   ├── services/
│   │   │   └── api.js           # API integration layer
│   │   ├── utils/
│   │   │   ├── cardUtils.js     # Card manipulation functions
│   │   │   ├── validation.js    # Client-side validation
│   │   │   └── constants.js     # App constants
│   │   ├── styles/
│   │   │   ├── globals.css      # Global styles
│   │   │   └── variables.css    # CSS custom properties
│   │   └── App.jsx              # Main app component
│   ├── tests/
│   │   ├── components/          # Component tests
│   │   ├── hooks/               # Hook tests
│   │   └── utils/               # Utility tests
│   ├── package.json
│   ├── vite.config.js
│   └── vitest.config.js
├── docs/
│   ├── api.md                   # API documentation
│   └── setup.md                 # Development setup guide
└── README.md                    # Main project documentation
```

## Backend Implementation Details

### Server Configuration (server.js)
```javascript
import express from 'express';
import cors from 'cors';
import { errorHandler } from './middleware/errorHandler.js';
import { logger } from './utils/logger.js';
import cardRoutes from './routes/cards.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware setup
app.use(cors({ origin: 'http://localhost:5173' })); // Vite dev server
app.use(express.json({ limit: '1mb' }));
app.use(logger.middleware);

// Routes
app.use('/api/cards', cardRoutes);

// Error handling
app.use(errorHandler);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
```

### Data Store (dataStore.js)
```javascript
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.join(__dirname, '../../data/cards.json');

// Thread-safe file operations with locking
class DataStore {
  constructor() {
    this.isWriting = false;
    this.writeQueue = [];
  }

  async readCards() {
    // Read cards with error handling and fallback
  }

  async writeCards(cards) {
    // Atomic write with backup creation
  }

  async backupData() {
    // Create timestamped backup files
  }
}

export const dataStore = new DataStore();
```

### Card Model (cardModel.js)
```javascript
import { v4 as uuidv4 } from 'uuid';

export class Card {
  constructor({ text, column, votes = 0 }) {
    this.id = uuidv4();
    this.text = text;
    this.column = column;
    this.votes = votes;
    this.createdAt = new Date().toISOString();
    this.updatedAt = new Date().toISOString();
  }

  static validateText(text) {
    // Validation logic with detailed error messages
  }

  static validateColumn(column) {
    // Column validation against allowed values
  }

  update(updates) {
    // Immutable update with validation
  }
}
```

## Success Criteria
- Functional retro board with all required features
- Clean, maintainable code following functional programming principles
- Comprehensive test coverage (>80%)
- Responsive design that works on different screen sizes
- Data persists between server restarts
- Intuitive drag-and-drop UX with visual feedback