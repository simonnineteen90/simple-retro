import { Board } from './components/Board/Board.jsx';
import { LoadingSpinner } from './components/common/LoadingSpinner.jsx';
import { useCards } from './hooks/useCards.js';
import './App.css';

function App() {
  const { 
    cards, 
    loading, 
    error, 
    refetch, 
    createCard, 
    updateCard, 
    voteCard, 
    deleteCard 
  } = useCards();

  if (loading) {
    return (
      <div className="app-loading">
        <LoadingSpinner size="large" />
        <p>Loading your retro board...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app-error">
        <h2>Oops! Something went wrong</h2>
        <p>{error}</p>
        <button onClick={refetch} className="retry-button">
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Simple Retro Board</h1>
        <p>Organize your team's thoughts into To Do, Active, and Completed</p>
      </header>
      
      <main>
        <Board
          cards={cards}
          onCardCreate={createCard}
          onCardUpdate={updateCard}
          onCardVote={voteCard}
          onCardDelete={deleteCard}
        />
      </main>
    </div>
  );
}

export default App;