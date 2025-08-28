import express from 'express';
import { authenticate } from '../middleware/auth.js';
import { validateNote } from '../middleware/validation.js';
import {
  getNotes,
  createNote,
  deleteNote
} from '../controllers/noteController.js';

const router = express.Router();

// All note routes require authentication
router.use(authenticate);

// Note routes
router.get('/', getNotes);
router.post('/', validateNote, createNote);
router.delete('/:id', deleteNote);

export default router;