import express from 'express';
import { newResidente, listResidentes, getResidenteById, deleteResidenteById, updateResidenteById, auth } from '../controllers/ResidenteController.js';

import {validarToken} from '../middlewares/auth.js';

const router = express.Router();

router.get('/', validarToken, listResidentes);
router.get('/:id', getResidenteById);
router.post('/', newResidente);
router.delete('/:id', deleteResidenteById);
router.put('/:id', updateResidenteById);
router.post('/auth', auth);

export default router;

