import { useState } from 'react';
import { validateCardText } from '../../utils/cardUtils.js';
import styles from './AddCardForm.module.css';

export function AddCardForm({ columnId, onSubmit, onCancel }) {
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const validation = validateCardText(text);
    if (!validation.isValid) {
      setError(validation.error);
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit({ text: text.trim(), column: columnId });
      setText('');
      setError('');
      onCancel(); // Close the form after successful submission
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      onCancel();
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <textarea
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          setError('');
        }}
        onKeyDown={handleKeyDown}
        placeholder="Enter card text..."
        rows={3}
        maxLength={500}
        className={styles.textarea}
        disabled={isSubmitting}
        autoFocus
      />
      
      {error && <div className={styles.error}>{error}</div>}
      
      <div className={styles.actions}>
        <button 
          type="submit" 
          disabled={isSubmitting || !text.trim()}
          className={styles.submitButton}
        >
          {isSubmitting ? 'Adding...' : 'Add Card'}
        </button>
        <button 
          type="button" 
          onClick={onCancel}
          disabled={isSubmitting}
          className={styles.cancelButton}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}