import express from 'express';
import UsuarioController from '../controllers/UsuarioController.js';

const router = express.Router();

router.get('/users', UsuarioController.listar);
router.post('/users', UsuarioController.criar);

export default router;
