import { expect, test } from 'e2e';

test('answers', async ({ request }) => {
  expect((await request.get('/')).status).toBe(200);
});
