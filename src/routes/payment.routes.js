import express from 'express';
import PaymentController from '../controllers/PaymentController.js';

const router = express.Router();
const paymentController = new PaymentController();

router.post('/initiate', paymentController.initiatePayment);
router.post('/confirm', paymentController.confirmPayment);

export default router;
