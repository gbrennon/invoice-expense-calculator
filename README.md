# Invoice Expense Calculator

A simple Express server that provides an API for calculating net amounts from invoices and expenses.

## Current State

This repository currently implements a basic Express server with a single endpoint:
- `GET /net-amount` - Returns "Hello World" as a test endpoint

The server is implemented in TypeScript and includes:
- Request logging middleware
- Proper HTTP status codes and content types
- Error handling

## Author

**Name:** Glauber Brennon  
**Email:** glauberbrennon@gmail.com  

## Repository

[https://github.com/gbrennon/invoice-expense-calculator](https://github.com/gbrennon/invoice-expense-calculator)

## Running the Server

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the server:
   ```bash
   npm start
   ```

3. Access the endpoint:
   ```
   http://localhost:3000/net-amount
   ```

## Future Features

- Implement Invoice and Expense interfaces
- Create InvoiceExpenseCalculator class with calculate_net method
- Add API endpoints for calculating net amounts
