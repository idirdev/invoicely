import { describe, it, expect } from "vitest";
import {
  calcLineTotal,
  calcSubtotal,
  calcTax,
  calcGrandTotal,
  calcInvoiceTotals,
  formatCurrency,
} from "./calculations";
import type { LineItem, Invoice } from "./types";

function makeItem(qty: number, price: number): LineItem {
  return { id: "x", description: "test", quantity: qty, unitPrice: price };
}

function makeInvoice(items: LineItem[], taxRate: number): Invoice {
  return {
    invoiceNumber: "INV-001",
    issueDate: "2026-01-01",
    dueDate: "2026-02-01",
    company: { name: "ACME", address: "", city: "", email: "", phone: "", website: "" },
    client: { name: "Client", address: "", city: "", email: "", phone: "" },
    items,
    taxRate,
    currency: "USD",
    notes: "",
  };
}

describe("calcLineTotal", () => {
  it("multiplies quantity by unit price", () => {
    expect(calcLineTotal(makeItem(3, 10))).toBe(30);
  });
  it("rounds to 2 decimal places", () => {
    expect(calcLineTotal(makeItem(3, 1.005))).toBe(3.01);
  });
  it("zero quantity yields zero", () => {
    expect(calcLineTotal(makeItem(0, 50))).toBe(0);
  });
  it("fractional quantity", () => {
    expect(calcLineTotal(makeItem(1.5, 10))).toBe(15);
  });
});

describe("calcSubtotal", () => {
  it("sums all line totals", () => {
    const items = [makeItem(2, 10), makeItem(3, 5)];
    expect(calcSubtotal(items)).toBe(35);
  });
  it("empty array yields 0", () => {
    expect(calcSubtotal([])).toBe(0);
  });
  it("rounds result to 2 decimal places", () => {
    const items = [makeItem(1, 0.1), makeItem(1, 0.2)];
    expect(calcSubtotal(items)).toBe(0.3);
  });
});

describe("calcTax", () => {
  it("calculates 10% tax correctly", () => {
    expect(calcTax(100, 10)).toBe(10);
  });
  it("0% tax returns 0", () => {
    expect(calcTax(100, 0)).toBe(0);
  });
  it("100% tax equals subtotal", () => {
    expect(calcTax(50, 100)).toBe(50);
  });
  it("rounds to 2 decimal places", () => {
    expect(calcTax(100, 8.5)).toBe(8.5);
  });
});

describe("calcGrandTotal", () => {
  it("sums subtotal and tax", () => {
    expect(calcGrandTotal(100, 10)).toBe(110);
  });
  it("zero tax", () => {
    expect(calcGrandTotal(250, 0)).toBe(250);
  });
  it("rounds correctly", () => {
    expect(calcGrandTotal(99.99, 10.01)).toBe(110);
  });
});

describe("calcInvoiceTotals", () => {
  it("calculates all totals correctly", () => {
    const invoice = makeInvoice([makeItem(2, 50)], 20);
    const totals = calcInvoiceTotals(invoice);
    expect(totals.subtotal).toBe(100);
    expect(totals.taxAmount).toBe(20);
    expect(totals.grandTotal).toBe(120);
  });
  it("zero tax rate", () => {
    const invoice = makeInvoice([makeItem(1, 200)], 0);
    const totals = calcInvoiceTotals(invoice);
    expect(totals.subtotal).toBe(200);
    expect(totals.taxAmount).toBe(0);
    expect(totals.grandTotal).toBe(200);
  });
  it("empty items yields all zeros", () => {
    const invoice = makeInvoice([], 10);
    const totals = calcInvoiceTotals(invoice);
    expect(totals.subtotal).toBe(0);
    expect(totals.taxAmount).toBe(0);
    expect(totals.grandTotal).toBe(0);
  });
});

describe("formatCurrency", () => {
  it("formats USD amount", () => {
    expect(formatCurrency(1234.56)).toContain("1,234.56");
  });
  it("formats EUR amount", () => {
    const result = formatCurrency(100, "EUR");
    expect(result).toContain("100");
  });
  it("formats zero", () => {
    expect(formatCurrency(0)).toContain("0.00");
  });
  it("formats large amounts with separators", () => {
    const result = formatCurrency(1000000);
    expect(result).toContain("1,000,000");
  });
});
