import { Invoice } from './Invoice';
import { Expense } from './Expense';

export interface NetAmount {
  amount: number;
  currency?: string;
  timestamp: Date;
}

export interface InvoiceExpenseCalculator {
  calculate_net(invoices: Invoice[], expenses: Expense[]): NetAmount;
}
