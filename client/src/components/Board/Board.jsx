import { DndContext, closestCenter } from '@dnd-kit/core';
import { Column } from '../Column/Column.jsx';
import { groupCardsByColumn } from '../../utils/cardUtils.js';
import { useDragAndDrop } from '../../hooks/useDragAndDrop.js';
import { COLUMN_ORDER, COLUMN_TITLES } from '../../utils/constants.js';
import styles from './Board.module.css';

export function Board({ 
  cards, 
  onCardUpdate, 
  onCardCreate, 
  onCardDelete, 
  onCardVote 
}) {
  const { sensors, handleDragEnd } = useDragAndDrop(cards, onCardUpdate);
  const groupedCards = groupCardsByColumn(cards);

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <div className={styles.board}>
        {COLUMN_ORDER.map(columnId => (
          <Column
            key={columnId}
            title={COLUMN_TITLES[columnId]}
            cards={groupedCards[columnId] || []}
            columnId={columnId}
            onCardCreate={onCardCreate}
            onCardUpdate={onCardUpdate}
            onCardDelete={onCardDelete}
            onCardVote={onCardVote}
          />
        ))}
      </div>
    </DndContext>
  );
}