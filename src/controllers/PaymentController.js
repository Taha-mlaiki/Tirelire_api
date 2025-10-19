import PaymentService from '../services/PaymentService.js';

export default class PaymentController {
  constructor() {
    this.paymentService = new PaymentService();
  }

  initiatePayment = async (req, res, next) => {
    try {
      const { groupId, payerId } = req.body;
      const result = await this.paymentService.initiatePayment({ groupId, payerId });
      res.status(201).json(result);
    } catch (error) {
      next(error);
    }
  };

  confirmPayment = async (req, res, next) => {
    try {
      const { paymentIntentId } = req.body;
      const result = await this.paymentService.confirmPayment(paymentIntentId);
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  };
}
