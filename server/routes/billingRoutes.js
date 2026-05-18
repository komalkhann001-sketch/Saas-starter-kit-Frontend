const express = require('express');
const { createCheckoutSession, stripeWebhook } = require('../controllers/billingController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.post('/checkout', protect, createCheckoutSession);
router.post('/webhook', express.raw({ type: 'application/json' }), stripeWebhook);

module.exports = router;
