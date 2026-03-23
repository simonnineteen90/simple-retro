export function sortCardsByVotes(cards) {
  return [...cards].sort((a, b) => b.votes - a.votes);
}

export function groupCardsByColumn(cards) {
  return {
    todo: cards.filter(card => card.column === 'todo'),
    active: cards.filter(card => card.column === 'active'),
    completed: cards.filter(card => card.column === 'completed')
  };
}

export function validateCardText(text) {
  if (!text || typeof text !== 'string') {
    return { isValid: false, error: 'Text is required' };
  }
  
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    return { isValid: false, error: 'Text cannot be empty' };
  }
  
  if (trimmed.length > 500) {
    return { isValid: false, error: 'Text must be 500 characters or less' };
  }
  
  return { isValid: true };
}

export function formatTimestamp(timestamp) {
  return new Date(timestamp).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}