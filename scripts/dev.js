// Starts the API server and the Vite dev server together: `npm run dev`
import { spawn } from 'node:child_process';

const run = (script) =>
  spawn(process.platform === 'win32' ? 'npm.cmd' : 'npm', ['run', script], {
    stdio: 'inherit',
    shell: process.platform === 'win32',
  });

const children = [run('dev:server'), run('dev:client')];
const stop = () => children.forEach((c) => c.kill());
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
