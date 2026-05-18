const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const Organization = require('../models/Organization');
const Invoice = require('../models/Invoice');
const Plan = require('../models/Plan');

// @desc    Create checkout session
// @route   POST /api/billing/checkout
// @access  Private (Admin only)
exports.createCheckoutSession = async (req, res, next) => {
  try {
    const { planId, orgId } = req.body;

    const org = await Organization.findById(orgId);
    if (!org) return res.status(404).json({ success: false, message: 'Organization not found' });

    const plan = await Plan.findById(planId);
    if (!plan) return res.status(404).json({ success: false, message: 'Plan not found' });

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [{ price: plan.stripePriceId, quantity: 1 }],
      mode: 'subscription',
      success_url: `${process.env.CLIENT_URL}/dashboard?success=true&plan=${plan.name.toLowerCase()}`,
      cancel_url: `${process.env.CLIENT_URL}/billing?canceled=true`,
      customer_email: req.user.email,
      metadata: { 
        orgId: orgId.toString(), 
        userId: req.user.id.toString(),
        planName: plan.name 
      },
    });

    res.status(200).json({ success: true, url: session.url });
  } catch (err) {
    next(err);
  }
};


// @desc    Stripe Webhook
// @route   POST /api/billing/webhook
// @access  Public (Called by Stripe)
exports.stripeWebhook = async (req, res, next) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the event
  switch (event.type) {
    case 'checkout.session.completed':
      const session = event.data.object;
      await handleSubscriptionCreated(session);
      break;
    case 'invoice.payment_succeeded':
      const invoice = event.data.object;
      await handlePaymentSucceeded(invoice);
      break;
    default:
      console.log(`Unhandled event type ${event.type}`);
  }

  res.json({ received: true });
};

async function handleSubscriptionCreated(session) {
  const { orgId, planName } = session.metadata;
  await Organization.findByIdAndUpdate(orgId, {
    stripeCustomerId: session.customer,
    stripeSubscriptionId: session.subscription,
    subscriptionStatus: 'active',
    plan: planName.toLowerCase()
  });
}


async function handlePaymentSucceeded(invoice) {
  // Logic to save invoice to DB
  const org = await Organization.findOne({ stripeCustomerId: invoice.customer });
  if (org) {
    await Invoice.create({
      userId: org.ownerId,
      organizationId: org._id,
      amount: invoice.amount_paid / 100,
      status: 'paid',
      stripeInvoiceId: invoice.id,
      pdfUrl: invoice.invoice_pdf,
    });
  }
}
