const { spawn } = require('child_process');

const port = process.env.PORT || 5000;
const host = process.env.HOST || '0.0.0.0';

const server = spawn('npx', ['next', 'dev', '-p', port.toString(), '-H', host], {
  stdio: 'inherit',
  env: { ...process.env, PORT: port.toString(), HOST: host }
});

server.on('error', (err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

process.on('SIGTERM', () => {
  server.kill('SIGTERM');
});

process.on('SIGINT', () => {
  server.kill('SIGINT');
});
