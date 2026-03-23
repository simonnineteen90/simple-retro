import { v4 as uuidv4 } from 'uuid';

export class Card {
  constructor({ text, column, votes = 0 }) {
    this.id = uuidv4();
    this.text = text;
    this.column = column;
    this.votes = Math.max(0, votes);
    this.createdAt = new Date().toISOString();
    this.updatedAt = new Date().toISOString();
  }

  static validateText(text) {
    if (!text || typeof text !== 'string') {
      return { isValid: false, error: 'Text is required and must be a string' };
    }
    if (text.trim().length === 0) {
      return { isValid: false, error: 'Text cannot be empty' };
    }
    if (text.length > 500) {
      return { isValid: false, error: 'Text must be 500 characters or less' };
    }
    return { isValid: true };
  }

  static validateColumn(column) {
    const validColumns = ['todo', 'active', 'completed'];
    if (!validColumns.includes(column)) {
      return { isValid: false, error: 'Column must be one of: todo, active, completed' };
    }
    return { isValid: true };
  }

  update(updates) {
    const newCard = { ...this };
    
    if (updates.text !== undefined) {
      const textValidation = Card.validateText(updates.text);
      if (!textValidation.isValid) {
        throw new Error(textValidation.error);
      }
      newCard.text = updates.text.trim();
    }
    
    if (updates.column !== undefined) {
      const columnValidation = Card.validateColumn(updates.column);
      if (!columnValidation.isValid) {
        throw new Error(columnValidation.error);
      }
      newCard.column = updates.column;
    }
    
    if (updates.votes !== undefined) {
      newCard.votes = Math.max(0, updates.votes);
    }
    
    newCard.updatedAt = new Date().toISOString();
    return newCard;
  }

  vote(increment = true) {
    const newVotes = increment ? this.votes + 1 : Math.max(0, this.votes - 1);
    return this.update({ votes: newVotes });
  }
}