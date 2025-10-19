import express from 'express';
import RotationController from '../controllers/RotationController.js';

const router = express.Router();
const rotationController = new RotationController();

router.post('/next', rotationController.processNextRound);

export default router;
