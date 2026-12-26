import { defineConfig } from 'e2e';
import { web } from '@e2e-dev/web';

export default defineConfig({
  targets: [
    {
      name: 'web',
      engine: web(),
      app: {
        url: 'http://127.0.0.1:4310',
        command: { executable: 'npm', args: ['run', 'dev'] },
      },
    },
  ],
});
