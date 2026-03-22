
import dotenv from 'dotenv';
dotenv.config();
import app from './app';
import connectDB from './config/database';

const PORT = process.env.PORT || 5000;
dotenv.config();
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`
    ✅ Server running on port ${PORT}
    📍 Health Check: http://localhost:${PORT}/health
    🔗 API Base URL: http://localhost:${PORT}/api/v1
    🌐 Client URL: ${process.env.CLIENT_URL || 'http://localhost:3000'}
    `);
  });
}).catch((error) => {
  console.error('❌ MongoDB connection failed:', error);
  process.exit(1);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err: Error) => {
  console.error('❌ Unhandled Rejection:', err.message);
  console.error(err.stack);
  process.exit(1);
});

// Handle uncaught exceptions
process.on('uncaughtException', (err: Error) => {
  console.error('❌ Uncaught Exception:', err.message);
  console.error(err.stack);
  process.exit(1);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received. Shutting down gracefully...');
  process.exit(0);
});