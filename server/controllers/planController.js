const Plan = require('../models/Plan');

// @desc    Get all plans
// @route   GET /api/plans
// @access  Public
exports.getPlans = async (req, res, next) => {
  try {
    const plans = await Plan.find({ isActive: true });
    res.status(200).json({ success: true, data: plans });
  } catch (err) {
    next(err);
  }
};

// @desc    Create a plan (Superadmin only)
// @route   POST /api/plans
// @access  Private (Superadmin only)
exports.createPlan = async (req, res, next) => {
  try {
    const plan = await Plan.create(req.body);
    res.status(201).json({ success: true, data: plan });
  } catch (err) {
    next(err);
  }
};
