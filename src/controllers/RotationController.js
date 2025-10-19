import RotationService from '../services/RotationService.js';

export default class RotationController {
  constructor() {
    this.rotationService = new RotationService();
  }

  processNextRound = async (req, res, next) => {
    try {
      const { groupId } = req.body;
      const result = await this.rotationService.processNextRound(groupId);
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  };
}
