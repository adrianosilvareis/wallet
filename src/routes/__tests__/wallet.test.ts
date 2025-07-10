import request from 'supertest';
import App from '../../index';

const app = new App().app;

describe('Wallet Routes', () => {
  describe('GET /api/v1/wallet/balance', () => {
    it('should return wallet balance', async () => {
      const response = await request(app)
        .get('/api/v1/wallet/balance')
        .expect(200);

      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('data');
      expect(response.body.data).toHaveProperty('id');
      expect(response.body.data).toHaveProperty('currency');
      expect(response.body.data).toHaveProperty('balance');
      expect(response.body.data).toHaveProperty('updatedAt');
    });
  });

  describe('GET /api/v1/wallet/transactions', () => {
    it('should return transaction history', async () => {
      const response = await request(app)
        .get('/api/v1/wallet/transactions')
        .expect(200);

      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('data');
      expect(Array.isArray(response.body.data)).toBe(true);
    });
  });

  describe('POST /api/v1/wallet/transactions', () => {
    it('should create a new credit transaction', async () => {
      const transactionData = {
        type: 'credit',
        amount: 100.50,
        currency: 'USD',
        description: 'Test credit transaction',
      };

      const response = await request(app)
        .post('/api/v1/wallet/transactions')
        .send(transactionData)
        .expect(201);

      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('data');
      expect(response.body.data).toHaveProperty('type', 'credit');
      expect(response.body.data).toHaveProperty('amount', 100.50);
    });

    it('should create a new debit transaction', async () => {
      const transactionData = {
        type: 'debit',
        amount: 50.25,
        currency: 'USD',
        description: 'Test debit transaction',
      };

      const response = await request(app)
        .post('/api/v1/wallet/transactions')
        .send(transactionData)
        .expect(201);

      expect(response.body).toHaveProperty('success', true);
      expect(response.body.data).toHaveProperty('type', 'debit');
      expect(response.body.data).toHaveProperty('amount', 50.25);
    });

    it('should return 400 for missing required fields', async () => {
      const response = await request(app)
        .post('/api/v1/wallet/transactions')
        .send({})
        .expect(400);

      expect(response.body).toHaveProperty('success', false);
      expect(response.body).toHaveProperty('message');
    });

    it('should return 400 for invalid transaction type', async () => {
      const transactionData = {
        type: 'invalid',
        amount: 100,
        currency: 'USD',
        description: 'Test transaction',
      };

      const response = await request(app)
        .post('/api/v1/wallet/transactions')
        .send(transactionData)
        .expect(400);

      expect(response.body).toHaveProperty('success', false);
      expect(response.body.message).toContain('Transaction type must be either "credit" or "debit"');
    });
  });
});
