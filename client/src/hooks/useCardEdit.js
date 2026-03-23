import { useState } from 'react';

export function useCardEdit(initialText = '') {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(initialText);
  const [error, setError] = useState('');

  const startEdit = () => {
    setText(initialText);
    setError('');
    setIsEditing(true);
  };

  const cancelEdit = () => {
    setText(initialText);
    setError('');
    setIsEditing(false);
  };

  const validateText = (value) => {
    if (!value || value.trim().length === 0) {
      setError('Text cannot be empty');
      return false;
    }
    if (value.length > 500) {
      setError('Text must be 500 characters or less');
      return false;
    }
    setError('');
    return true;
  };

  const saveEdit = (onSave) => {
    if (validateText(text)) {
      onSave(text.trim());
      setIsEditing(false);
      return true;
    }
    return false;
  };

  const handleKeyDown = (e, onSave) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      saveEdit(onSave);
    } else if (e.key === 'Escape') {
      cancelEdit();
    }
  };

  return {
    isEditing,
    text,
    error,
    setText,
    startEdit,
    cancelEdit,
    saveEdit,
    handleKeyDown,
    validateText
  };
}