
// import express, { Application } from 'express';
// import cors from 'cors';
// import helmet from 'helmet';
// import morgan from 'morgan';
// import compression from 'compression';
// import cookieParser from 'cookie-parser';
// import mongoSanitize from 'express-mongo-sanitize';
// import xss from 'xss-clean';
// import rateLimit from 'express-rate-limit';
// import session from 'express-session';
// import passport from 'passport';
// import symptomRoutes from './routes/symptom.routes';

// // Import passport configuration
// try {
//   require('./config/oauth');
// } catch (error) {
//   console.warn('⚠️ OAuth configuration failed:', error);
// }

// import connectDB from './config/database';
// import routes from './routes';
// import errorHandler from './middleware/error.middleware';
// import { createServer } from 'http';
// import { Server } from 'socket.io';
// import { setupSocket } from './config/socket';
// import chatRoutes from './routes/chat.routes';
// import analysisRoutes from './routes/analysis.routes';
// import oauthConfig from './config/oauth'; // This will configure Passport
// import dotenv from 'dotenv';

// const app: Application = express();
// dotenv.config();

// // Connect to MongoDB
// connectDB();

// oauthConfig; 
// // CORS configuration
// // const corsOptions = {
// //   origin: process.env.CLIENT_URL || 'http://localhost:3000',
// //   credentials: true,
// //   methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
// //   allowedHeaders: ['Content-Type', 'Authorization']
// // };

// // const corsOptions = {
// //   origin: function (origin: string | undefined, callback: (err: Error | null, allow?: boolean) => void) {
// //     const allowedOrigins = [
// //       process.env.CLIENT_URL || 'http://localhost:3000',
// //       'http://localhost:3000',
// //       'http://localhost:5000',
// //       'http://127.0.0.1:3000',
// //         'https://medicarenepal.vercel.app',
// //       'http://127.0.0.1:5000'
// //     ];
    
// //     // Allow requests with no origin (like mobile apps or curl requests)
// //     if (!origin || allowedOrigins.indexOf(origin) !== -1) {
// //       callback(null, true);
// //     } else {
// //       console.log('CORS blocked origin:', origin);
// //       callback(new Error('Not allowed by CORS'));
// //     }
// //   },
// //   credentials: true,
// //   methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
// //   allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept'],
// //   exposedHeaders: ['Set-Cookie']
// // };
// // Remove the duplicate corsOptions declaration
// // Keep only ONE corsOptions definition

// // CORS configuration - MORE PERMISSIVE FOR DEVELOPMENT
// const corsOptions = {
//   origin: function (origin: string | undefined, callback: (err: Error | null, allow?: boolean) => void) {
//     const allowedOrigins = [
//       process.env.CLIENT_URL || 'http://localhost:3000',
//       'http://localhost:3000',
//       'http://localhost:5000',
//       'http://127.0.0.1:3000',
//       'http://127.0.0.1:5000'
//     ];
    
//     // Allow requests with no origin (like mobile apps or curl requests)
//     if (!origin || allowedOrigins.indexOf(origin) !== -1) {
//       callback(null, true);
//     } else {
//       console.log('CORS blocked origin:', origin);
//       callback(new Error('Not allowed by CORS'));
//     }
//   },
//   credentials: true,
//   methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
//   allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept'],
//   exposedHeaders: ['Set-Cookie']
// };

// // USE ONLY ONE corsOptions - remove the duplicate
// app.use(cors(corsOptions));
// // Security middleware
// app.use(helmet());
// app.use(xss());
// app.use(mongoSanitize());

// // Rate limiting
// const limiter = rateLimit({
//   windowMs: 15 * 60 * 1000,
//   max: 1000,
//   message: 'Too many requests from this IP, please try again later.',
// });
// app.use('/api', limiter);

// // Body parsing
// app.use(express.json({ limit: '10mb' }));
// app.use(express.urlencoded({ extended: true, limit: '10mb' }));
// app.use(cookieParser());

// // Session configuration - FIXED for OAuth
// app.use(session({
//   secret: process.env.JWT_SECRET || 'medicare-session-secret',
//   resave: false,
//   saveUninitialized: false,
//   cookie: {
//     secure: process.env.NODE_ENV === 'production',
//     httpOnly: true,
//     maxAge: 24 * 60 * 60 * 1000,
//     sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax'
//   }
// }));

// // Initialize Passport - ONLY if OAuth is configured
// const hasOAuthConfig = process.env.GOOGLE_CLIENT_ID || process.env.GITHUB_CLIENT_ID;
// if (hasOAuthConfig) {
//   app.use(passport.initialize());
//   app.use(passport.session());
// } else {
//   console.log('ℹ️  OAuth disabled - running in basic auth mode');
// }

// // Compression
// app.use(compression());

// // Logging
// if (process.env.NODE_ENV === 'development') {
//   app.use(morgan('dev'));
// }

// // Serve uploaded files
// app.use('/uploads', express.static('uploads'));

// // Health check endpoint
// app.get('/health', (_req, res) => {
//   res.status(200).json({
//     status: 'healthy',
//     timestamp: new Date().toISOString(),
//     service: 'Medicare Nepal Backend',
//     environment: process.env.NODE_ENV,
//     uptime: process.uptime(),
//     oauth: {
//       google: !!process.env.GOOGLE_CLIENT_ID,
//       github: !!process.env.GITHUB_CLIENT_ID
//     }
//   });
// });

// // Simple test endpoint
// app.get('/api/test', (_req, res) => {
//   res.status(200).json({
//     success: true,
//     message: 'Server is working!',
//     timestamp: new Date().toISOString(),
//   });
// });

// // API routes
// app.use('/api/v1', routes);
// app.use('/api/v1/chat', chatRoutes);
// app.use('/api/v1/analysis', analysisRoutes);
// app.use('/api/v1/symptom', symptomRoutes);
// // 404 handler
// app.use('*', (_req, res) => {
//   res.status(404).json({
//     success: false,
//     message: 'Route not found',
//   });
// });

// // Error handling middleware
// app.use(errorHandler);

// // Create HTTP server for Socket.io
// const httpServer = createServer(app);

// // Setup Socket.io
// const io = new Server(httpServer, {
//   cors: {
//     origin: process.env.CLIENT_URL || 'http://localhost:3000',
//     credentials: true
//   },
//   pingTimeout: 60000,
//   pingInterval: 25000
// });
// setupSocket(io);

// // Export for server.ts
// export default httpServer;



import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import mongoSanitize from 'express-mongo-sanitize';
import xss from 'xss-clean';
import rateLimit from 'express-rate-limit';
import session from 'express-session';
import passport from 'passport';

import connectDB from './config/database';
import routes from './routes';
import errorHandler from './middleware/error.middleware';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { setupSocket } from './config/socket';
import chatRoutes from './routes/chat.routes';
import analysisRoutes from './routes/analysis.routes';
import symptomRoutes from './routes/symptom.routes';
import dotenv from 'dotenv';

const app: Application = express();
dotenv.config();

// Connect to MongoDB
connectDB();

// CORS configuration - SINGLE DEFINITION
const corsOptions = {
  origin: function (origin: string | undefined, callback: (err: Error | null, allow?: boolean) => void) {
    const allowedOrigins = [
      process.env.CLIENT_URL || 'http://localhost:3000',
      'http://localhost:3000',
      'http://localhost:5000',
      'http://127.0.0.1:3000',
      'http://127.0.0.1:5000'
    ];
    
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin || allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      console.log('CORS blocked origin:', origin);
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept'],
  exposedHeaders: ['Set-Cookie']
};

app.use(cors(corsOptions));

// Security middleware
app.use(helmet());
app.use(xss());
app.use(mongoSanitize());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 1000,
  message: 'Too many requests from this IP, please try again later.',
});
app.use('/api', limiter);

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());

// Session configuration
app.use(session({
  secret: process.env.JWT_SECRET || 'medicare-session-secret',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000,
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax'
  }
}));

// Initialize Passport - ONLY if OAuth is configured
const hasOAuthConfig = process.env.GOOGLE_CLIENT_ID || process.env.GITHUB_CLIENT_ID;
if (hasOAuthConfig) {
  app.use(passport.initialize());
  app.use(passport.session());
} else {
  console.log('ℹ️  OAuth disabled - running in basic auth mode');
}

// Compression
app.use(compression());

// Logging
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Serve uploaded files
app.use('/uploads', express.static('uploads'));

// Health check endpoint
app.get('/health', (_req, res) => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'Medicare Nepal Backend',
    environment: process.env.NODE_ENV,
    uptime: process.uptime(),
    oauth: {
      google: !!process.env.GOOGLE_CLIENT_ID,
      github: !!process.env.GITHUB_CLIENT_ID
    }
  });
});

// Simple test endpoint
app.get('/api/test', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is working!',
    timestamp: new Date().toISOString(),
  });
});

// API routes
app.use('/api/v1', routes);
app.use('/api/v1/chat', chatRoutes);
app.use('/api/v1/analysis', analysisRoutes);
app.use('/api/v1/symptom', symptomRoutes);

// 404 handler
app.use('*', (_req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

// Error handling middleware
app.use(errorHandler);

// Create HTTP server for Socket.io
const httpServer = createServer(app);

// Setup Socket.io
const io = new Server(httpServer, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:3000',
    credentials: true
  },
  pingTimeout: 60000,
  pingInterval: 25000
});
setupSocket(io);

// Export for server.ts
export default httpServer;