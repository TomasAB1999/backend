import express from 'express';
import { newCancha, listCanchas, getCanchaById, deleteCanchaById, updateCanchaById } from '../controllers/CanchaController.js';

const router = express.Router();

router.get('/', listCanchas);
router.get('/:id', getCanchaById);
router.post('/', newCancha);
router.delete('/:id', deleteCanchaById);
router.put('/:id', updateCanchaById);

export default router;

