# Simple Retro Board

A simple retro board application built with React and Node.js for agile ceremonies. The application provides a three-column interface (To Do, Active, Completed) where users can create, edit, vote on, and move cards between columns.

## Features

- **Three-column layout**: To Do, Active, and Completed columns
- **Card management**: Create, edit, and delete cards with inline editing
- **Voting system**: Upvote and downvote cards with real-time count display
- **Drag and drop**: Move cards between columns with intuitive drag-and-drop
- **Auto-sorting**: Cards are automatically sorted by vote count within each column
- **Data persistence**: All data is automatically saved and persists across sessions
- **Responsive design**: Works on desktop, tablet, and mobile devices
- **Real-time updates**: Optimistic updates for smooth user experience

## Tech Stack

### Backend
- **Node.js 22** with ES6+ modules
- **Express.js** for REST API
- **JSON file storage** for simple persistence
- **Joi** for request validation
- **UUID** for unique card identifiers

### Frontend
- **React 19** with modern hooks
- **Vite** for fast development and building
- **@dnd-kit** for accessible drag-and-drop
- **CSS Modules** for component-scoped styling
- **Fetch API** for backend communication

## Quick Start

### Prerequisites
- Node.js 22 or higher
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd simple-retro
```

2. Install backend dependencies:
```bash
cd server
npm install
```

3. Install frontend dependencies:
```bash
cd ../client
npm install
```

### Running the Application

1. Start the backend server:
```bash
cd server
npm run dev
```
The API will be available at `http://localhost:3000`

2. In a new terminal, start the frontend:
```bash
cd client
npm run dev
```
The app will be available at `http://localhost:5173`

### API Health Check
Visit `http://localhost:3000/health` to verify the backend is running.

## Project Structure

```
simple-retro/
├── server/                 # Backend API
│   ├── src/
│   │   ├── routes/        # API route handlers
│   │   ├── models/        # Data models and validation
│   │   ├── utils/         # Utilities (data store, logging, validation)
│   │   ├── middleware/    # Express middleware
│   │   └── server.js      # Main server entry point
│   ├── data/              # JSON data files and backups
│   └── tests/             # Server tests
├── client/                # Frontend React app
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── services/      # API integration
│   │   ├── utils/         # Utility functions
│   │   └── styles/        # Global styles
│   └── tests/             # Frontend tests
└── docs/                  # Documentation
```

## API Documentation

### Base URL
`http://localhost:3000/api`

### Endpoints

#### GET /cards
Get all cards.
- **Response**: `{ success: boolean, data: Card[], timestamp: string }`

#### POST /cards
Create a new card.
- **Body**: `{ text: string, column: string }`
- **Response**: `{ success: boolean, data: Card }`

#### PUT /cards/:id
Update an existing card.
- **Body**: `{ text?: string, column?: string }`
- **Response**: `{ success: boolean, data: Card }`

#### POST /cards/:id/vote
Increment vote count for a card.
- **Response**: `{ success: boolean, data: Card }`

#### DELETE /cards/:id/vote
Decrement vote count for a card.
- **Response**: `{ success: boolean, data: Card }`

#### DELETE /cards/:id
Delete a card.
- **Response**: `{ success: boolean, message: string }`

### Card Schema
```javascript
{
  id: string,           // UUID
  text: string,         // Card content (1-500 chars)
  column: string,       // 'todo' | 'active' | 'completed'
  votes: number,        // Vote count (≥ 0)
  createdAt: string,    // ISO timestamp
  updatedAt: string     // ISO timestamp
}
```

## Usage Guide

### Creating Cards
1. Click the **+** button in any column header
2. Type your card content (up to 500 characters)
3. Press Enter or click "Add Card" to save
4. Press Escape or click "Cancel" to discard

### Editing Cards
1. Click on any card's text
2. Edit the content in the text area
3. Press Enter or click "Save" to save changes
4. Press Escape or click "Cancel" to discard changes

### Voting
- Click **👍** to upvote a card
- Click **👎** to downvote a card (minimum 0 votes)
- Cards are automatically sorted by vote count (highest first)

### Moving Cards
- **Drag and Drop**: Click and drag cards between columns
- **Edit Method**: Click a card to edit, then change its column

### Deleting Cards
- Click the **🗑️** button on any card
- Confirm the deletion in the popup dialog

## Development

### Available Scripts

#### Backend (server/)
- `npm run dev` - Start development server with auto-reload
- `npm start` - Start production server
- `npm test` - Run tests
- `npm run test:coverage` - Run tests with coverage

#### Frontend (client/)
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm test` - Run tests
- `npm run lint` - Run ESLint

### Development Features

- **Hot Module Replacement** (HMR) in development
- **Auto-restart** for backend on file changes
- **Optimistic updates** for smooth UX
- **Error boundaries** for graceful error handling
- **Data validation** on both client and server
- **Automatic backups** of data files

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Troubleshooting

### Common Issues

1. **Port already in use**
   - Change the port in `server/src/server.js` (backend) or use Vite's `--port` flag (frontend)

2. **CORS errors**
   - Ensure the backend CORS configuration matches your frontend URL

3. **Module import errors**
   - Ensure you're using Node.js 22+ for ES6 module support

4. **Dependencies issues**
   - Delete `node_modules` and `package-lock.json`, then run `npm install`

### Development Tips

- Use browser developer tools to inspect API calls
- Check the browser console for React errors
- Monitor the server logs for API issues
- Data is stored in `server/data/cards.json` - you can inspect or reset it manually

For more help, check the issues on GitHub or create a new issue.