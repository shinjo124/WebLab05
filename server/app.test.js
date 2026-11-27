import { test, expect } from 'vitest';
import request from 'supertest';
import app from './app.js';
test('health endpoint responds', async () => {
  const response = await request(app).get('/api/health');
  expect(response.status).toBe(200);
  expect(response.body).toEqual({ status: 'ok' });
});
