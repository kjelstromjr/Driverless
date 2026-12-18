const request = require('supertest');

const BASE_URL = 'http://localhost:3000';

describe('Page Loading', () => {
  it('Returns HTML page', async () => {
    const res = await request(BASE_URL)
      .get('/');

    expect(res.statusCode).toBe(200);
  });
});