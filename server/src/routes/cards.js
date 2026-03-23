import express from 'express';
import { dataStore } from '../utils/dataStore.js';
import { Card } from '../models/cardModel.js';
import { validateRequest, cardValidation } from '../utils/validation.js';

const router = express.Router();

// GET /api/cards - Get all cards
router.get('/', async (req, res, next) => {
  try {
    const data = await dataStore.readCards();
    res.json({
      success: true,
      data: data.cards,
      timestamp: data.lastModified
    });
  } catch (error) {
    next(error);
  }
});

// POST /api/cards - Create a new card
router.post('/', validateRequest(cardValidation.create), async (req, res, next) => {
  try {
    const { text, column } = req.validatedBody;
    const newCard = new Card({ text: text.trim(), column });
    
    const data = await dataStore.readCards();
    data.cards.push(newCard);
    await dataStore.writeCards(data);
    
    res.status(201).json({
      success: true,
      data: newCard
    });
  } catch (error) {
    next(error);
  }
});

// PUT /api/cards/:id - Update a card
router.put('/:id', validateRequest(cardValidation.update), async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.validatedBody;
    
    const data = await dataStore.readCards();
    const cardIndex = data.cards.findIndex(card => card.id === id);
    
    if (cardIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Card not found'
      });
    }
    
    const updatedCard = new Card(data.cards[cardIndex]).update(updates);
    data.cards[cardIndex] = updatedCard;
    await dataStore.writeCards(data);
    
    res.json({
      success: true,
      data: updatedCard
    });
  } catch (error) {
    next(error);
  }
});

// POST /api/cards/:id/vote - Increment vote count
router.post('/:id/vote', async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const data = await dataStore.readCards();
    const cardIndex = data.cards.findIndex(card => card.id === id);
    
    if (cardIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Card not found'
      });
    }
    
    const updatedCard = new Card(data.cards[cardIndex]).vote(true);
    data.cards[cardIndex] = updatedCard;
    await dataStore.writeCards(data);
    
    res.json({
      success: true,
      data: updatedCard
    });
  } catch (error) {
    next(error);
  }
});

// DELETE /api/cards/:id/vote - Decrement vote count
router.delete('/:id/vote', async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const data = await dataStore.readCards();
    const cardIndex = data.cards.findIndex(card => card.id === id);
    
    if (cardIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Card not found'
      });
    }
    
    const updatedCard = new Card(data.cards[cardIndex]).vote(false);
    data.cards[cardIndex] = updatedCard;
    await dataStore.writeCards(data);
    
    res.json({
      success: true,
      data: updatedCard
    });
  } catch (error) {
    next(error);
  }
});

// DELETE /api/cards/:id - Delete a card
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const data = await dataStore.readCards();
    const cardIndex = data.cards.findIndex(card => card.id === id);
    
    if (cardIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Card not found'
      });
    }
    
    data.cards.splice(cardIndex, 1);
    await dataStore.writeCards(data);
    
    res.json({
      success: true,
      message: 'Card deleted successfully'
    });
  } catch (error) {
    next(error);
  }
});

export default router;