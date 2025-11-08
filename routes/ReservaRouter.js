import express from 'express';
import { newReserva, listReservas, getReservaById, deleteReservaById, updateReservaById } from '../controllers/ReservaController.js';

const router = express.Router();

router.get('/', listReservas);
router.get('/:id', getReservaById);
router.post('/', newReserva);
router.delete('/:id', deleteReservaById);
router.put('/:id', updateReservaById);

export default router;

