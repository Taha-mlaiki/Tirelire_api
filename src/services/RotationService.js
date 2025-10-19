import { Group } from '../models/Group.js';

export default class RotationService {
  async processNextRound(groupId) {
    const group = await Group.findById(groupId).populate('order');
    if (!group) throw new Error('Group not found');

    if (group.currentRound > group.totalRounds) {
      group.status = 'completed';
      await group.save();
      return { message: 'All rounds completed', status: 'completed' };
    }

    const receiver = group.order[group.currentRound - 1];
    if (!receiver) throw new Error('Receiver not found for this round');

    // Update balances
    const existingBalance = group.balances.find(
      (b) => b.member.toString() === receiver._id.toString()
    );
    if (existingBalance) existingBalance.received += group.paymentAmount;
    else group.balances.push({ member: receiver._id, received: group.paymentAmount });

    group.currentRound += 1;

    if (group.currentRound > group.totalRounds) {
      group.status = 'completed';
    }

    await group.save();
    return { receiver, currentRound: group.currentRound, status: group.status };
  }
}
