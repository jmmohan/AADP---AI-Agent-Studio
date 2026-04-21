import { Router } from 'express';
import { getOrderById } from '../controllers/orders.controller';

const router = Router();

// GET /orders/:orderId - Retrieve order details by ID
router.get('/orders/:orderId', getOrderById);

// GET /orders - Error when no ID provided
router.get('/orders', (req, res) => {
  res.status(400).json({ error: 'Order ID is required' });
});

export default router;