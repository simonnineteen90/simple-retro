import { useDraggable } from '@dnd-kit/core';
import { useState } from 'react';
import { useCardEdit } from '../../hooks/useCardEdit.js';
import styles from './Card.module.css';

export function Card({ card, onUpdate, onDelete, onVote }) {
  const [isVoting, setIsVoting] = useState(false);
  const { isEditing, text, error, setText, startEdit, cancelEdit, saveEdit, handleKeyDown } = 
    useCardEdit(card.text);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    isDragging,
  } = useDraggable({
    id: card.id,
  });

  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
    opacity: isDragging ? 0.5 : 1,
  } : undefined;

  const handleSave = async (newText) => {
    try {
      await onUpdate(card.id, { text: newText });
    } catch (err) {
      console.error('Failed to update card:', err);
    }
  };

  const handleVote = async (increment) => {
    if (isVoting) return;
    
    setIsVoting(true);
    try {
      await onVote(card.id, increment);
    } catch (err) {
      console.error('Failed to vote:', err);
    } finally {
      setIsVoting(false);
    }
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this card?')) {
      onDelete(card.id);
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={styles.card}
      {...attributes}
      {...listeners}
    >
      {isEditing ? (
        <div className={styles.editMode}>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => handleKeyDown(e, handleSave)}
            className={styles.textarea}
            rows={3}
            maxLength={500}
            autoFocus
          />
          {error && <div className={styles.error}>{error}</div>}
          <div className={styles.editActions}>
            <button 
              onClick={() => saveEdit(handleSave)}
              className={styles.saveButton}
            >
              Save
            </button>
            <button 
              onClick={cancelEdit}
              className={styles.cancelButton}
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className={styles.viewMode}>
          <div className={styles.content} onClick={startEdit}>
            {card.text}
          </div>
          
          <div className={styles.actions}>
            <div className={styles.votes}>
              <button 
                onClick={() => handleVote(true)}
                disabled={isVoting}
                className={styles.voteButton}
                aria-label="Upvote"
              >
                👍
              </button>
              <span className={styles.voteCount}>{card.votes}</span>
              <button 
                onClick={() => handleVote(false)}
                disabled={isVoting || card.votes === 0}
                className={styles.voteButton}
                aria-label="Downvote"
              >
                👎
              </button>
            </div>
            
            <button 
              onClick={handleDelete}
              className={styles.deleteButton}
              aria-label="Delete card"
            >
              🗑️
            </button>
          </div>
        </div>
      )}
    </div>
  );
}