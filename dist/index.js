"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const app = (0, express_1.default)();
const port = 3000;
console.log('Initializing Express application...');
// Add middleware to log requests
app.use((req, res, next) => {
    console.log(`Received ${req.method} request to ${req.url}`);
    next();
});
app.get('/net-amount', (req, res) => {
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
