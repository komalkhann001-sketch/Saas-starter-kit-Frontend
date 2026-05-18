const express = require('express');
const { getPlans, createPlan } = require('../controllers/planController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.route('/')
  .get(getPlans)
  .post(protect, authorize('superadmin'), createPlan);

module.exports = router;
