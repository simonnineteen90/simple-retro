import { useState, useEffect } from 'react';
import { fetchCards, createCard, updateCard, voteCard, deleteCard } from '../services/api.js';

export function useCards() {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadCards = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetchCards();
      setCards(response.data);
    } catch (err) {
      setError(err.message);
      console.error('Failed to load cards:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCards();
  }, []);

  const handleCreateCard = async (cardData) => {
    try {
      // Optimistic update
      const tempCard = { 
        ...cardData, 
        id: 'temp-' + Date.now(), 
        votes: 0, 
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      setCards(prev => [...prev, tempCard]);

      const response = await createCard(cardData);
      
      // Replace temp card with real card
      setCards(prev => 
        prev.map(card => 
          card.id === tempCard.id ? response.data : card
        )
      );
      
      return response.data;
    } catch (err) {
      // Rollback optimistic update
      setCards(prev => prev.filter(card => !card.id.startsWith('temp-')));
      throw err;
    }
  };

  const handleUpdateCard = async (id, updates) => {
    try {
      // Optimistic update
      const originalCards = cards;
      setCards(prev => 
        prev.map(card => 
          card.id === id 
            ? { ...card, ...updates, updatedAt: new Date().toISOString() }
            : card
        )
      );

      const response = await updateCard(id, updates);
      
      // Update with server response
      setCards(prev => 
        prev.map(card => 
          card.id === id ? response.data : card
        )
      );
      
      return response.data;
    } catch (err) {
      // Rollback optimistic update
      setCards(originalCards);
      throw err;
    }
  };

  const handleVoteCard = async (id, increment = true) => {
    try {
      // Optimistic update
      const originalCards = cards;
      setCards(prev => 
        prev.map(card => 
          card.id === id 
            ? { 
                ...card, 
                votes: increment ? card.votes + 1 : Math.max(0, card.votes - 1),
                updatedAt: new Date().toISOString()
              }
            : card
        )
      );

      const response = await voteCard(id, increment);
      
      // Update with server response
      setCards(prev => 
        prev.map(card => 
          card.id === id ? response.data : card
        )
      );
      
      return response.data;
    } catch (err) {
      // Rollback optimistic update
      setCards(originalCards);
      throw err;
    }
  };

  const handleDeleteCard = async (id) => {
    try {
      // Optimistic update
      const originalCards = cards;
      setCards(prev => prev.filter(card => card.id !== id));

      await deleteCard(id);
    } catch (err) {
      // Rollback optimistic update
      setCards(originalCards);
      throw err;
    }
  };

  return {
    cards,
    loading,
    error,
    refetch: loadCards,
    createCard: handleCreateCard,
    updateCard: handleUpdateCard,
    voteCard: handleVoteCard,
    deleteCard: handleDeleteCard
  };
}