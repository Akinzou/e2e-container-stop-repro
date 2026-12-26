import { createServer } from 'node:http';

createServer((_, response) => response.end('ok')).listen(4310, '127.0.0.1');
