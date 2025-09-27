import { LineItem, Invoice, InvoiceTotals } from "./types";

/**
 * Calculate the total for a single line item.
 * Returns quantity * unitPrice, rounded to 2 decimal places.
 */
export function calcLineTotal(item: LineItem): number {
  const total = item.quantity * item.unitPrice;
  return Math.round(total * 100) / 100;
}

/**
 * Calculate the subtotal for all line items.
 * Sum of all individual line totals.
 */
export function calcSubtotal(items: LineItem[]): number {
  const subtotal = items.reduce((sum, item) => {
    return sum + calcLineTotal(item);
  }, 0);
  return Math.round(subtotal * 100) / 100;
}

/**
 * Calculate the tax amount based on subtotal and tax rate.
 * taxRate is a percentage (e.g. 10 for 10%).
 */
export function calcTax(subtotal: number, taxRate: number): number {
  const tax = subtotal * (taxRate / 100);
  return Math.round(tax * 100) / 100;
}

/**
 * Calculate the grand total: subtotal + tax.
 */
export function calcGrandTotal(subtotal: number, taxAmount: number): number {
  return Math.round((subtotal + taxAmount) * 100) / 100;
}

/**
 * Calculate all totals for an invoice in one call.
 */
export function calcInvoiceTotals(invoice: Invoice): InvoiceTotals {
  const subtotal = calcSubtotal(invoice.items);
  const taxAmount = calcTax(subtotal, invoice.taxRate);
  const grandTotal = calcGrandTotal(subtotal, taxAmount);
  return { subtotal, taxAmount, grandTotal };
}

/**
 * Format a number as currency string.
 */
export function formatCurrency(amount: number, currency: string = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}
