const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Plan = require('../models/Plan');
const stripe = require('stripe');

dotenv.config({ path: './.env' });

const stripeClient = stripe(process.env.STRIPE_SECRET_KEY);

const plans = [
  {
    name: 'Free',
    price: 0,
    currency: 'usd',
    features: ['Up to 5 members', 'Basic features', 'Community support'],
    maxUsers: 5,
    stripePriceId: 'free_plan_dummy' // Stripe doesn't need checkout for $0 usually
  },
  {
    name: 'Pro',
    price: 29,
    currency: 'usd',
    features: ['Up to 50 members', 'Advanced Analytics', 'Priority Support'],
    maxUsers: 50,
    stripePriceId: null // To be created
  },
  {
    name: 'Enterprise',
    price: 99,
    currency: 'usd',
    features: ['Unlimited members', 'Custom integration', 'Dedicated manager'],
    maxUsers: 1000,
    stripePriceId: null // To be created
  }
];

const seedPlans = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected...');

    // Clear existing plans
    await Plan.deleteMany();
    console.log('Old plans removed.');

    for (const plan of plans) {
      if (plan.price > 0) {
        console.log(`Creating Stripe product for ${plan.name}...`);
        const product = await stripeClient.products.create({
          name: `${plan.name} Plan`,
          description: plan.features.join(', '),
        });

        const price = await stripeClient.prices.create({
          unit_amount: plan.price * 100,
          currency: plan.currency,
          recurring: { interval: 'month' },
          product: product.id,
        });

        plan.stripePriceId = price.id;
        console.log(`Created Stripe Price ID: ${price.id}`);
      }

      await Plan.create(plan);
      console.log(`${plan.name} plan saved to database.`);
    }

    console.log('All plans seeded successfully!');
    process.exit();
  } catch (err) {
    console.error('Error seeding plans:', err.message);
    process.exit(1);
  }
};

seedPlans();
