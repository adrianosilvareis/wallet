# Wallet API

A Node.js REST API built with Express, TypeScript, Jest, and Docker for wallet management functionality.

## 🚀 Features

- **Express.js** - Fast, unopinionated web framework
- **TypeScript** - Type-safe JavaScript
- **Jest** - Testing framework with coverage reports
- **Docker** - Containerization for development and production (Node.js 22)
- **Pino** - High-performance structured logging
- **ESLint** - Code linting and formatting
- **Helmet** - Security middleware
- **CORS** - Cross-origin resource sharing
- **Health checks** - Application monitoring

## 📋 Prerequisites

- Node.js 22+ (if running locally)
- Docker & Docker Compose (recommended)
- npm or yarn

## 🛠️ Installation

### Option 1: Using Docker (Recommended)

1. Clone the repository:
```bash
git clone <repository-url>
cd wallet
```

2. Copy environment variables:
```bash
cp .env.example .env
```

3. Run with Docker Compose:
```bash
# Development mode
docker-compose up app-dev

# Production mode
docker-compose up app
```

### Option 2: Local Development

1. Install dependencies:
```bash
npm install
```

2. Copy environment variables:
```bash
cp .env.example .env
```

3. Start development server:
```bash
npm run dev
```

## 🏃‍♂️ Available Scripts

```bash
# Development
npm run dev          # Start development server with hot reload
npm run build        # Build TypeScript to JavaScript
npm start           # Start production server

# Testing
npm test            # Run tests
npm run test:watch  # Run tests in watch mode
npm run test:coverage # Run tests with coverage report

# Linting
npm run lint        # Check code style
npm run lint:fix    # Fix code style issues
```

## 🐳 Docker Commands

```bash
# Build development image
docker build -f Dockerfile.dev -t wallet-dev .

# Build production image
docker build -t wallet-prod .

# Run development container
docker run -p 3000:3000 -v $(pwd):/app wallet-dev

# Run production container
docker run -p 3000:3000 wallet-prod
```

## 📚 API Endpoints

### Health Check
- `GET /health` - Returns application health status

### Wallet Management
- `GET /api/v1/wallet/balance` - Get wallet balance
- `GET /api/v1/wallet/transactions` - Get transaction history
- `POST /api/v1/wallet/transactions` - Create new transaction

### Example API Usage

#### Health Check
```bash
curl http://localhost:3000/health
```

#### Get Wallet Balance
```bash
curl http://localhost:3000/api/v1/wallet/balance
```

#### Get Transaction History
```bash
curl http://localhost:3000/api/v1/wallet/transactions
```

#### Create Transaction
```bash
curl -X POST http://localhost:3000/api/v1/wallet/transactions \
  -H "Content-Type: application/json" \
  -d '{
    "type": "credit",
    "amount": 100.50,
    "currency": "USD",
    "description": "Test deposit"
  }'
```

## ✅ Verification Commands

After starting the application, verify it's working correctly:

### Quick Health Check
```bash
curl http://localhost:3000/health
```

### Complete API Test
```bash
# Test all endpoints in sequence
echo "=== Testing Health Check ===" && \
curl -s http://localhost:3000/health && \
echo -e "\n\n=== Testing Wallet Balance ===" && \
curl -s http://localhost:3000/api/v1/wallet/balance && \
echo -e "\n\n=== Testing Wallet Transactions ===" && \
curl -s http://localhost:3000/api/v1/wallet/transactions && \
echo -e "\n\n=== Testing Create Transaction ===" && \
curl -s -X POST http://localhost:3000/api/v1/wallet/transactions \
  -H "Content-Type: application/json" \
  -d '{"type": "debit", "amount": 25, "currency": "USD", "description": "Test transaction"}' && \
echo -e "\n"
```

### Docker Container Status
```bash
# Check if container is running and healthy
docker ps
docker inspect wallet-app --format='{{.State.Health.Status}}'
docker logs wallet-app --tail 10
```

### Expected Health Response
```json
{
  "status": "OK",
  "timestamp": "2025-07-10T00:00:00.000Z",
  "uptime": 42.123,
  "environment": "development",
  "version": "1.0.0"
}
```

## 🧪 Testing

The project includes comprehensive tests for all routes and middleware:

```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode during development
npm run test:watch
```

## 📁 Project Structure

```
src/
├── index.ts                 # Application entry point
├── middleware/              # Express middleware
│   ├── errorHandler.ts      # Global error handling
│   └── logger.ts            # Request logging
├── routes/                  # API routes
│   ├── __tests__/           # Route tests
│   │   ├── health.test.ts
│   │   └── wallet.test.ts
│   ├── health.ts            # Health check routes
│   └── wallet.ts            # Wallet management routes
└── tests/
    └── setup.ts             # Test configuration
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file based on `.env.example`:

```env
NODE_ENV=development
PORT=3000
```

### TypeScript Configuration

The project uses strict TypeScript configuration in `tsconfig.json` with:
- Strict type checking
- ES2020 target
- Source maps for debugging
- Declaration files generation

### Jest Configuration

Testing is configured in `jest.config.js` with:
- TypeScript support via ts-jest
- Coverage reporting
- Test file patterns
- Setup files for test environment

## 🚀 Deployment

### Production Build

```bash
# Build the application
npm run build

# Start production server
npm start
```

### Docker Production

```bash
# Build production image
docker build -t wallet-api .

# Run production container
docker run -p 3000:3000 -e NODE_ENV=production wallet-api
```

## � Logging

The application uses **Pino**, a high-performance JSON logger:

### Development Mode
- Pretty-printed logs with colors
- Human-readable timestamps
- Request/response logging with duration
- Error stack traces

### Production Mode
- Structured JSON logs
- Configurable log levels via `LOG_LEVEL` environment variable
- Request correlation and performance metrics

### Log Levels
- `fatal` - Critical errors that crash the application
- `error` - Error events but the application continues
- `warn` - Warning events
- `info` - General application information (default)
- `debug` - Detailed debugging information
- `trace` - Very detailed debugging information

## �🛡️ Security

- **Helmet** - Sets various HTTP headers for security
- **CORS** - Configurable cross-origin resource sharing
- **Input validation** - Request data validation
- **Error handling** - Secure error responses

## 📈 Monitoring

- Health check endpoint at `/health`
- Structured request/response logging with Pino
- Error tracking with detailed context
- Performance metrics (request duration)
- Uptime monitoring support

## 🚀 Recent Updates

### v1.1.0 (Latest)
- **Upgraded to Node.js 22**: Updated Docker images and runtime
- **Pino Logging**: Replaced console logging with high-performance Pino
  - Structured JSON logs in production
  - Pretty-printed logs in development
  - Request/response logging with performance metrics
  - Configurable log levels
- **Enhanced Error Handling**: Improved error logging with request context
- **Better Development Experience**: Enhanced logging readability during development

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Run tests and linting
6. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.
