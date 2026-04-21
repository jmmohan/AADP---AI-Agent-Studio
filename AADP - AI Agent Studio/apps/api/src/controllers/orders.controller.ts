import { Request, Response } from 'express';
import { fetchOrderById } from '../services/orders.service';

export const getOrderById = async (req: Request, res: Response) => {
  const { orderId } = req.params;
  if (!orderId) {
    return res.status(400).json({ error: 'Order ID is required' });
  }
  try {
    const order = await fetchOrderById(orderId);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};