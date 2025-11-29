// Force port 5000 before Next.js starts
process.env.PORT = '5000';
process.env.HOST = '0.0.0.0';

// Override process.argv to replace -p 3000 with -p 5000
const args = process.argv;
const portIndex = args.indexOf('-p');
if (portIndex !== -1 && args[portIndex + 1] === '3000') {
  args[portIndex + 1] = '5000';
}
