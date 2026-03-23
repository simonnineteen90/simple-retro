import { useDroppable } from '@dnd-kit/core';
import { useState } from 'react';
import { Card } from '../Card/Card.jsx';
import { AddCardForm } from '../AddCardForm/AddCardForm.jsx';
import { sortCardsByVotes } from '../../utils/cardUtils.js';
import styles from './Column.module.css';

export function Column({ 
  title, 
  cards, 
  columnId, 
  onCardCreate, 
  onCardUpdate, 
  onCardDelete, 
  onCardVote 
}) {
  const [showAddForm, setShowAddForm] = useState(false);
  const sortedCards = sortCardsByVotes(cards);

  const { isOver, setNodeRef } = useDroppable({
    id: columnId,
  });

  const handleAddCard = async (cardData) => {
    await onCardCreate(cardData);
    setShowAddForm(false);
  };

  return (
    <div className={styles.column}>
      <div className={styles.header}>
        <h2 className={styles.title}>{title}</h2>
        <div className={styles.count}>{cards.length}</div>
        <button 
          onClick={() => setShowAddForm(true)}
          className={styles.addButton}
          aria-label={`Add card to ${title}`}
        >
          +
        </button>
      </div>

      {showAddForm && (
        <AddCardForm
          columnId={columnId}
          onSubmit={handleAddCard}
          onCancel={() => setShowAddForm(false)}
        />
      )}

      <div
        ref={setNodeRef}
        className={`${styles.cardList} ${isOver ? styles.draggingOver : ''}`}
      >
        {sortedCards.map((card) => (
          <Card
            key={card.id}
            card={card}
            onUpdate={onCardUpdate}
            onDelete={onCardDelete}
            onVote={onCardVote}
          />
        ))}
        {sortedCards.length === 0 && !showAddForm && (
          <div className={styles.emptyState}>
            <p>No cards yet</p>
            <p>Click the + button to add one</p>
          </div>
        )}
      </div>
    </div>
  );
}