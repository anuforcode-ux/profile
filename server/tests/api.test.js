import assert from 'node:assert/strict';
import test from 'node:test';
import jwt from 'jsonwebtoken';
import request from 'supertest';

// Ensure test env variables exist before importing app
process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test-secret-key-with-more-than-32-characters';
process.env.ALLOWED_ORIGINS = 'http://localhost:5173';

const { createApp } = await import('../src/app.js');
const app = createApp();

test('GET /api/health returns 200 and service status', async () => {
  const res = await request(app).get('/api/health');
  assert.equal(res.status, 200);
  assert.equal(res.body.success, true);
  assert.equal(res.body.service, 'anu-preetha-portfolio-api');
});

test('Unknown /api route returns 404 JSON error', async () => {
  const res = await request(app).get('/api/does-not-exist');
  assert.equal(res.status, 404);
  assert.equal(res.body.success, false);
});

test('POST /api/admin/register is not exposed (returns 404)', async () => {
  const res = await request(app)
    .post('/api/admin/register')
    .send({ username: 'hacker', password: 'Password123!' });
  assert.equal(res.status, 404);
});

test('Protected admin endpoints reject unauthenticated requests with 401', async () => {
  const sampleId = '507f1f77bcf86cd799439011';
  const endpoints = [
    ['post', '/api/projects'],
    ['put', `/api/projects/${sampleId}`],
    ['delete', `/api/projects/${sampleId}`],
    ['post', '/api/skills'],
    ['put', `/api/skills/${sampleId}`],
    ['delete', `/api/skills/${sampleId}`],
    ['post', '/api/achievements'],
    ['put', `/api/achievements/${sampleId}`],
    ['delete', `/api/achievements/${sampleId}`],
    ['get', '/api/admin/messages'],
    ['patch', `/api/admin/messages/${sampleId}/read`],
    ['delete', `/api/admin/messages/${sampleId}`],
    ['get', '/api/admin/me'],
  ];

  for (const [method, path] of endpoints) {
    const res = await request(app)[method](path).send({});
    assert.equal(res.status, 401, `Expected 401 on ${method.toUpperCase()} ${path}`);
  }
});

test('Protected endpoint rejects tampered JWT with 401', async () => {
  const badToken = jwt.sign({ sub: '507f1f77bcf86cd799439011', role: 'admin' }, 'wrong-secret');
  const res = await request(app)
    .get('/api/admin/messages')
    .set('Authorization', `Bearer ${badToken}`);
  assert.equal(res.status, 401);
});

test('POST /api/admin/login rejects malformed credentials payload with 400', async () => {
  const res = await request(app).post('/api/admin/login').send({
    username: 'ad',
    password: '123',
  });
  assert.equal(res.status, 400);
  assert.equal(res.body.success, false);
});

test('GET /api/projects/:id rejects malformed MongoDB ObjectId with 400', async () => {
  const res = await request(app).get('/api/projects/not-a-valid-id');
  assert.equal(res.status, 400);
  assert.equal(res.body.success, false);
});

test('POST /api/contact validates input fields and rejects invalid payload with 400', async () => {
  const res = await request(app).post('/api/contact').send({
    name: 'A',
    email: 'invalid-email',
    subject: 'Hi',
    message: 'Short',
  });
  assert.equal(res.status, 400);
  assert.equal(res.body.success, false);
});

test('POST /api/contact honeypot trap catches spam bots without DB requirement', async () => {
  const res = await request(app).post('/api/contact').send({
    name: 'Spam Bot',
    email: 'bot@spam.example',
    subject: 'Buy things',
    message: 'This is an automated spam submission.',
    website: 'http://spam-site.example',
  });
  assert.equal(res.status, 201);
  assert.equal(res.body.success, true);
});

test('CORS allows configured origin and blocks unauthorized origins', async () => {
  const allowed = await request(app)
    .get('/api/health')
    .set('Origin', 'http://localhost:5173');
  assert.equal(allowed.status, 200);
  assert.equal(allowed.headers['access-control-allow-origin'], 'http://localhost:5173');

  const blocked = await request(app)
    .get('/api/health')
    .set('Origin', 'https://unauthorized-origin.example');
  assert.equal(blocked.status, 403);
});
