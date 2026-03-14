import { Router } from 'express';
import {
  getNotes,
  createNote,
  updateNote,
  deleteNote,
  toggleArchiveNote,
} from '../controllers/noteController.js';

const router = Router();

router.get('/', getNotes);
router.post('/', createNote);
router.put('/:id', updateNote);
router.delete('/:id', deleteNote);
router.put("/archive/:id", toggleArchiveNote);

export default router;
