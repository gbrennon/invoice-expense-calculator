import express from 'express';
import { Request, Response } from 'express';

const app = express();
const port = 3000;

console.log('Initializing Express application...');

// Add middleware to log requests
app.use((req: Request, res: Response, next) => {
  console.log(`Received ${req.method} request to ${req.url}`);
  next();
});

app.get('/net-amount', (req: Request, res: Response) => {
  console.log('Handling /net-amount request');
  res.status(200).send('Hello World');
});

const server = app.listen(port, '0.0.0.0', () => {
  console.log(`Server running at http://localhost:${port}`);
});

// Add error handling for the server
server.on('error', (error) => {
  console.error('Server error:', error);
});
