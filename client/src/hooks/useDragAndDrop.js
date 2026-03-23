import { useSensors, useSensor, PointerSensor, KeyboardSensor } from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';

export function useDragAndDrop(cards, onCardUpdate) {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    // If dropped on the same card, do nothing
    if (activeId === overId) return;

    // Find the card being moved
    const card = cards.find(c => c.id === activeId);
    if (!card) return;

    // Check if dropped on a column (droppable container)
    const columnId = overId.toString();
    if (['todo', 'active', 'completed'].includes(columnId)) {
      // Moving to a different column
      if (card.column !== columnId) {
        onCardUpdate(activeId, { column: columnId });
      }
    }
  };

  return { sensors, handleDragEnd };
}