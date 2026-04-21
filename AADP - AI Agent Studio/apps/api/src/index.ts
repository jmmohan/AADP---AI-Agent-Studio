import express from 'express';
import ordersRoutes from './routes/orders.routes';
// ... other imports

const app = express();
app.use(express.json());

// Existing route imports
// ...

// Register new orders route
app.use('/api', ordersRoutes);

// ... existing server setup code

export default app;