// Mock service to fetch order data by ID
export const fetchOrderById = async (orderId: string) => {
  // Placeholder for actual data fetching logic
  // For now, return a mock order if ID matches a pattern
  if (orderId === '123') {
    return {
      id: '123',
      status: 'Completed',
      totalAmount: 250.0,
      items: [
        { productId: 'A1', quantity: 2, price: 50 },
        { productId: 'B2', quantity: 1, price: 150 }
      ],
      createdAt: '2024-04-27T10:00:00Z'
    };
  }
  // Return null if not found
  return null;
};