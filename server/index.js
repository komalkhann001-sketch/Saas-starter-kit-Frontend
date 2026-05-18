const express = require('express');
const dotenv = require('dotenv');
const morgan = require('morgan');
const cors = require('cors');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const passport = require('passport');
const connectDB = require('./config/db');

// Load env vars
dotenv.config();

// Passport config
require('./config/passport')(passport);

// Connect to database
connectDB();

const app = express();

// Body parser
app.use(express.json());

// Cookie parser
app.use(cookieParser());

// Dev logging middleware
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Set security headers
app.use(helmet());

// Enable CORS
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);

const auth = require('./routes/authRoutes');
const users = require('./routes/userRoutes');
const orgs = require('./routes/orgRoutes');
const plans = require('./routes/planRoutes');
const billing = require('./routes/billingRoutes');

app.use('/api/auth', auth);
app.use('/api/users', users);
app.use('/api/organizations', orgs);
app.use('/api/plans', plans);
app.use('/api/billing', billing);

// Basic Route
app.get('/', (req, res) => {
  res.json({ success: true, message: 'SaaS API is running...' });
});

const errorHandler = require('./middleware/error');
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
  console.log(`Error: ${err.message}`);
  // Close server & exit process
  server.close(() => process.exit(1));
});
