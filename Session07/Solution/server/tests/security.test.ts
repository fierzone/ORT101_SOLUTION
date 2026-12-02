import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { app } from '../src/app';

describe('Security regression tests (Session 7)', () => {
  it('returns 403 when user B attempts to update user A task (IDOR)', async () => {
    const res = await request(app)
      .patch('/api/tasks/task-owned-by-user-a')
      .set('Authorization', 'Bearer token-for-user-b')
      .send({ status: 'done' });

    expect(res.status).toBe(403);
    expect(res.body.error).toBe('Forbidden');
  });

  it('returns 403 when user B attempts to delete user A task (IDOR)', async () => {
    const res = await request(app)
      .delete('/api/tasks/task-owned-by-user-a')
      .set('Authorization', 'Bearer token-for-user-b');

    expect(res.status).toBe(403);
  });

  it('does not leak stack traces on 500 errors', async () => {
    const res = await request(app).get('/api/debug-error-test');
    expect(res.status).toBe(500);
    expect(res.body.stack).toBeUndefined();
    expect(res.body.error).toBe('Internal server error');
  });

  it('rejects task titles exceeding 80 characters with 400', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .set('Authorization', 'Bearer token-for-user-a')
      .send({ title: 'a'.repeat(81) });

    expect(res.status).toBe(400);
  });
});
