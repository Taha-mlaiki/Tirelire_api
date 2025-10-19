import { stripe } from '../config/stripe.js';
import PaymentRepository from '../repositories/PaymentRepository.js';
import RotationService from './RotationService.js';
import { Group } from '../models/Group.js';
import { User } from '../models/User.js';

export default class PaymentService {
  constructor() {
    this.paymentRepository = new PaymentRepository();
    this.rotationService = new RotationService();
  }

  async initiatePayment({ groupId, payerId }) {
    const group = await Group.findById(groupId);
    if (!group) throw new Error('Group not found');

    const payer = await User.findById(payerId);
    if (!payer) throw new Error('User not found');

    const paymentIntent = await stripe.paymentIntents.create({
      amount: group.paymentAmount * 100, // in cents
      currency: 'usd',
      metadata: { groupId, payerId },
    });

    const payment = await this.paymentRepository.create({
      group: groupId,
      payer: payerId,
      amount: group.paymentAmount,
      stripePaymentIntentId: paymentIntent.id,
    });

    return {
      clientSecret: paymentIntent.client_secret,
      payment,
    };
  }

  async confirmPayment(paymentIntentId) {
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
    if (paymentIntent.status !== 'succeeded') throw new Error('Payment not completed');

    const payment = await this.paymentRepository.findByIntentId(paymentIntentId);
    if (!payment) throw new Error('Payment record not found');

    payment.status = 'completed';
    await payment.save();

    // 🔁 After successful payment, move to the next rotation round
    const rotationResult = await this.rotationService.processNextRound(payment.group._id);

    return {
      message: 'Payment confirmed and next round processed',
      payment,
      rotationResult,
    };
  }
}
