import { Invoice } from './Invoice';
import { Expense } from './Expense';
import { InvoiceExpenseCalculator, NetAmount } from './InvoiceExpenseCalculator';

export class SimpleInvoiceExpenseCalculator implements InvoiceExpenseCalculator {
  calculate_net(invoices: Invoice[], expenses: Expense[]): NetAmount {
    const totalInvoices = invoices.reduce((sum, invoice) => sum + invoice.amount, 0);
    const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    
    return {
      amount: totalInvoices - totalExpenses,
      timestamp: new Date(),
      // Default currency can be set here or made configurable
      currency: 'USD'
    };
  }
}
