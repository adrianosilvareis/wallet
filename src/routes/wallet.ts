import { Router, Request, Response } from 'express';

const router = Router();

interface WalletBalance {
  id: string;
  currency: string;
  balance: number;
  updatedAt: string;
}

interface WalletTransaction {
  id: string;
  type: 'credit' | 'debit';
  amount: number;
  currency: string;
  description: string;
  timestamp: string;
}

// Mock data for demonstration
const mockWallet: WalletBalance = {
  id: '1',
  currency: 'USD',
  balance: 1000.00,
  updatedAt: new Date().toISOString(),
};

const mockTransactions: WalletTransaction[] = [
  {
    id: '1',
    type: 'credit',
    amount: 500.00,
    currency: 'USD',
    description: 'Initial deposit',
    timestamp: new Date().toISOString(),
  },
  {
    id: '2',
    type: 'credit',
    amount: 500.00,
    currency: 'USD',
    description: 'Bonus credit',
    timestamp: new Date().toISOString(),
  },
];

// Get wallet balance
router.get('/balance', (req: Request, res: Response): void => {
  res.status(200).json({
    success: true,
    data: mockWallet,
  });
});

// Get transaction history
router.get('/transactions', (req: Request, res: Response): void => {
  res.status(200).json({
    success: true,
    data: mockTransactions,
  });
});

// Add a new transaction
router.post('/transactions', (req: Request, res: Response): void => {
  const { type, amount, currency, description } = req.body;
  
  // Basic validation
  if (!type || !amount || !currency || !description) {
    res.status(400).json({
      success: false,
      message: 'Missing required fields: type, amount, currency, description',
    });
    return;
  }

  if (type !== 'credit' && type !== 'debit') {
    res.status(400).json({
      success: false,
      message: 'Transaction type must be either "credit" or "debit"',
    });
    return;
  }

  const newTransaction: WalletTransaction = {
    id: (mockTransactions.length + 1).toString(),
    type,
    amount: parseFloat(amount),
    currency,
    description,
    timestamp: new Date().toISOString(),
  };

  mockTransactions.push(newTransaction);
  
  // Update wallet balance
  if (type === 'credit') {
    mockWallet.balance += newTransaction.amount;
  } else {
    mockWallet.balance -= newTransaction.amount;
  }
  mockWallet.updatedAt = new Date().toISOString();

  res.status(201).json({
    success: true,
    data: newTransaction,
  });
});

export { router as walletRouter };
