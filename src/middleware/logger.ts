import pino from 'pino';
import { Request, Response, NextFunction } from 'express';

// Configuração do Pino logger
const isDevelopment = process.env.NODE_ENV === 'development';

export const pinoLogger = pino({
  level: process.env.LOG_LEVEL || 'info',
  formatters: {
    level: (label) => {
      return { level: label.toUpperCase() };
    },
  },
  timestamp: pino.stdTimeFunctions.isoTime,
  ...(isDevelopment && {
    transport: {
      target: 'pino-pretty',
      options: {
        colorize: true,
        ignore: 'pid,hostname',
        translateTime: 'yyyy-mm-dd HH:MM:ss',
        singleLine: true,
      },
    },
  }),
});

// Middleware de logging para Express
export const logger = (req: Request, res: Response, next: NextFunction): void => {
  const startTime = Date.now();
  
  // Log da requisição
  pinoLogger.info({
    method: req.method,
    url: req.url,
    userAgent: req.get('User-Agent'),
    ip: req.ip,
    query: req.query,
  }, 'Incoming request');

  // Override do res.end para capturar a resposta
  const originalEnd = res.end;
  res.end = function(chunk?: any, encoding?: any, cb?: any) {
    const duration = Date.now() - startTime;
    
    // Log da resposta
    pinoLogger.info({
      method: req.method,
      url: req.url,
      statusCode: res.statusCode,
      duration: `${duration}ms`,
      userAgent: req.get('User-Agent'),
      ip: req.ip,
    }, 'Request completed');

    return originalEnd.call(this, chunk, encoding, cb);
  };

  next();
};

// Export do logger para uso em outros módulos
export { pinoLogger as log };
