import Payment from '../models/Payment.js';

export default class PaymentRepository {
  async create(paymentData) {
    return await Payment.create(paymentData);
  }

  async findByIntentId(intentId) {
    return await Payment.findOne({ stripePaymentIntentId: intentId }).populate(['payer', 'group']);
  }

  async updateStatus(paymentId, status) {
    return await Payment.findByIdAndUpdate(paymentId, { status }, { new: true });
  }
}
