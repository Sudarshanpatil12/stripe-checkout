import express from 'express';
import cors from 'cors';

import stripeRoutes from './routes/stripe.routes.js';
import { webhook } from './controllers/stripe.controller.js';

const app = express();

// Request logging middleware
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(
      `${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`
    );
  });
  next();
});

// ✅ Fix CORS: allow multiple dev origins
const allowedOrigins = ['http://localhost:5173', 'http://localhost:5175'];
app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
  })
);

// ✅ Normal JSON parsing (but not for webhook)
app.use(express.json());

// Test route
app.get('/', (req, res) => {
  res.send('Hello from server!!');
});

// Stripe API routes
app.use('/api/stripe', stripeRoutes);

// ✅ Webhook route must come AFTER express.json and use raw body
app.post(
  '/api/stripe/webhook',
  express.raw({ type: 'application/json' }),
  webhook
);

// Global error handler
app.use((err, req, res, next) => {
  console.error('EXPRESS GLOBAL ERROR HANDLER:', err);
  res.status(500).json({
    message: err.message || 'Internal Server Error',
  });
});

export default app;
