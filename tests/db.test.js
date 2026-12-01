const pool = require('../src/db');

const dbTest = process.env.DB_HOST ? test : test.skip;

dbTest('database responds to SELECT 1', async () => {
  const res = await pool.query('SELECT 1 AS value');
  expect(res.rows[0].value).toBe(1);
});

afterAll(async () => {
  await pool.end();
});
