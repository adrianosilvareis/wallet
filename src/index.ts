import express, { Application, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

// Import routes
import { healthRouter } from './routes/health';
import { walletRouter } from './routes/wallet';

// Import middleware
import { errorHandler } from './middleware/errorHandler';
import { logger, log } from './middleware/logger';

class App {
  public app: Application;
  private readonly port: string | number;

  constructor() {
    this.app = express();
    this.port = process.env.PORT || 3000;
    
    this.initializeMiddlewares();
    this.initializeRoutes();
    this.initializeErrorHandling();
  }

  private initializeMiddlewares(): void {
    // Security middleware
    this.app.use(helmet());
    
    // CORS middleware
    this.app.use(cors({
      origin: process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:3000'],
      credentials: true,
    }));
    
    // Body parsing middleware
    this.app.use(express.json({ limit: '10mb' }));
    this.app.use(express.urlencoded({ extended: true }));
    
    // Logger middleware
    this.app.use(logger);
  }

  private initializeRoutes(): void {
    // Health check route
    this.app.use('/health', healthRouter);
    
    // API routes
    this.app.use('/api/v1/wallet', walletRouter);
    
    // 404 handler
    this.app.use('*', (req: Request, res: Response) => {
      res.status(404).json({
        success: false,
        message: 'Route not found',
        path: req.originalUrl,
      });
    });
  }

  private initializeErrorHandling(): void {
    this.app.use(errorHandler);
  }

  public listen(): void {
    this.app.listen(this.port, () => {
      log.info(`🚀 Server running on port ${this.port}`);
      log.info(`📊 Health check available at http://localhost:${this.port}/health`);
      log.info(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
    });
  }
}

const app = new App();

// Only start the server if this file is run directly (not imported)
if (require.main === module) {
  app.listen();
}

export default App;
