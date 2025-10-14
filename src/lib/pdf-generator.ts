import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
} from "@react-pdf/renderer";
import { Invoice } from "./types";
import { calcLineTotal, calcSubtotal, calcTax, calcGrandTotal, formatCurrency } from "./calculations";
import { format, parseISO } from "date-fns";

function formatDate(dateStr: string): string {
  try {
    return format(parseISO(dateStr), "MMM dd, yyyy");
  } catch {
    return dateStr;
  }
}

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontFamily: "Helvetica",
    fontSize: 10,
    color: "#1f2937",
    backgroundColor: "#ffffff",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontFamily: "Helvetica-Bold",
    color: "#1f2937",
    letterSpacing: 1,
  },
  invoiceNumber: {
    fontSize: 10,
    color: "#6366f1",
    fontFamily: "Helvetica",
    marginTop: 4,
  },
  headerRight: {
    textAlign: "right",
    fontSize: 9,
  },
  headerLabel: {
    color: "#9ca3af",
    fontSize: 8,
  },
  headerValue: {
    color: "#374151",
    marginBottom: 3,
  },
  divider: {
    height: 3,
    backgroundColor: "#6366f1",
    borderRadius: 2,
    marginBottom: 24,
  },
  parties: {
    flexDirection: "row",
    gap: 40,
    marginBottom: 24,
  },
  partyBlock: {
    flex: 1,
  },
  partyLabel: {
    fontSize: 7,
    fontFamily: "Helvetica-Bold",
    color: "#9ca3af",
    textTransform: "uppercase",
    letterSpacing: 2,
    marginBottom: 6,
  },
  partyName: {
    fontSize: 11,
    fontFamily: "Helvetica-Bold",
    color: "#1f2937",
    marginBottom: 3,
  },
  partyDetail: {
    fontSize: 9,
    color: "#6b7280",
    marginBottom: 1.5,
  },
  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#f9fafb",
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: "#f3f4f6",
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
  },
  tableHeaderText: {
    fontSize: 7,
    fontFamily: "Helvetica-Bold",
    color: "#6b7280",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  tableRow: {
    flexDirection: "row",
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#f9fafb",
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderLeftColor: "#f3f4f6",
    borderRightColor: "#f3f4f6",
  },
  colDesc: { flex: 5 },
  colQty: { flex: 2, textAlign: "right" },
  colPrice: { flex: 2, textAlign: "right" },
  colAmount: { flex: 3, textAlign: "right" },
  totalsContainer: {
    backgroundColor: "#f9fafb",
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: "#f3f4f6",
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
  },
  totalsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 2,
  },
  totalsLabel: {
    fontSize: 9,
    color: "#6b7280",
  },
  totalsValue: {
    fontSize: 9,
    fontFamily: "Helvetica-Bold",
    color: "#374151",
  },
  totalsDivider: {
    height: 1,
    backgroundColor: "#e5e7eb",
    marginVertical: 6,
  },
  grandTotalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 4,
  },
  grandTotalLabel: {
    fontSize: 14,
    fontFamily: "Helvetica-Bold",
    color: "#1f2937",
  },
  grandTotalValue: {
    fontSize: 14,
    fontFamily: "Helvetica-Bold",
    color: "#6366f1",
  },
  notesSection: {
    marginTop: 24,
  },
  notesLabel: {
    fontSize: 7,
    fontFamily: "Helvetica-Bold",
    color: "#9ca3af",
    textTransform: "uppercase",
    letterSpacing: 2,
    marginBottom: 6,
  },
  notesText: {
    fontSize: 9,
    color: "#6b7280",
    lineHeight: 1.5,
  },
  footer: {
    position: "absolute",
    bottom: 30,
    left: 40,
    right: 40,
    textAlign: "center",
    borderTopWidth: 1,
    borderTopColor: "#f3f4f6",
    paddingTop: 10,
  },
  footerText: {
    fontSize: 8,
    color: "#9ca3af",
  },
  footerCompany: {
    fontSize: 8,
    color: "#d1d5db",
    marginTop: 2,
  },
});

interface InvoicePDFProps {
  invoice: Invoice;
}

export function InvoicePDF({ invoice }: InvoicePDFProps) {
  const subtotal = calcSubtotal(invoice.items);
  const taxAmount = calcTax(subtotal, invoice.taxRate);
  const grandTotal = calcGrandTotal(subtotal, taxAmount);

  return React.createElement(
    Document,
    null,
    React.createElement(
      Page,
      { size: "A4", style: styles.page },

      // Header
      React.createElement(
        View,
        { style: styles.header },
        React.createElement(
          View,
          null,
          React.createElement(Text, { style: styles.title }, "INVOICE"),
          React.createElement(Text, { style: styles.invoiceNumber }, invoice.invoiceNumber)
        ),
        React.createElement(
          View,
          { style: styles.headerRight },
          React.createElement(Text, { style: styles.headerLabel }, "Issued"),
          React.createElement(Text, { style: styles.headerValue }, formatDate(invoice.issueDate)),
          React.createElement(Text, { style: styles.headerLabel }, "Due"),
          React.createElement(Text, { style: styles.headerValue }, formatDate(invoice.dueDate))
        )
      ),

      // Divider
      React.createElement(View, { style: styles.divider }),

      // Parties
      React.createElement(
        View,
        { style: styles.parties },
        // Company
        React.createElement(
          View,
          { style: styles.partyBlock },
          React.createElement(Text, { style: styles.partyLabel }, "FROM"),
          React.createElement(Text, { style: styles.partyName }, invoice.company.name || "Your Company"),
          invoice.company.address ? React.createElement(Text, { style: styles.partyDetail }, invoice.company.address) : null,
          invoice.company.city ? React.createElement(Text, { style: styles.partyDetail }, invoice.company.city) : null,
          invoice.company.phone ? React.createElement(Text, { style: styles.partyDetail }, invoice.company.phone) : null,
          invoice.company.email ? React.createElement(Text, { style: styles.partyDetail }, invoice.company.email) : null
        ),
        // Client
        React.createElement(
          View,
          { style: styles.partyBlock },
          React.createElement(Text, { style: styles.partyLabel }, "BILL TO"),
          React.createElement(Text, { style: styles.partyName }, invoice.client.name || "Client Name"),
          invoice.client.address ? React.createElement(Text, { style: styles.partyDetail }, invoice.client.address) : null,
          invoice.client.city ? React.createElement(Text, { style: styles.partyDetail }, invoice.client.city) : null,
          invoice.client.phone ? React.createElement(Text, { style: styles.partyDetail }, invoice.client.phone) : null,
          invoice.client.email ? React.createElement(Text, { style: styles.partyDetail }, invoice.client.email) : null
        )
      ),

      // Table Header
      React.createElement(
        View,
        { style: styles.tableHeader },
        React.createElement(Text, { style: { ...styles.tableHeaderText, ...styles.colDesc } }, "DESCRIPTION"),
        React.createElement(Text, { style: { ...styles.tableHeaderText, ...styles.colQty } }, "QTY"),
        React.createElement(Text, { style: { ...styles.tableHeaderText, ...styles.colPrice } }, "PRICE"),
        React.createElement(Text, { style: { ...styles.tableHeaderText, ...styles.colAmount } }, "AMOUNT")
      ),

      // Table Rows
      ...invoice.items.map((item) =>
        React.createElement(
          View,
          { style: styles.tableRow, key: item.id },
          React.createElement(Text, { style: styles.colDesc }, item.description || "—"),
          React.createElement(Text, { style: styles.colQty }, String(item.quantity)),
          React.createElement(Text, { style: styles.colPrice }, formatCurrency(item.unitPrice, invoice.currency)),
          React.createElement(Text, { style: { ...styles.colAmount, fontFamily: "Helvetica-Bold" } }, formatCurrency(calcLineTotal(item), invoice.currency))
        )
      ),

      // Totals
      React.createElement(
        View,
        { style: styles.totalsContainer },
        React.createElement(
          View,
          { style: styles.totalsRow },
          React.createElement(Text, { style: styles.totalsLabel }, "Subtotal"),
          React.createElement(Text, { style: styles.totalsValue }, formatCurrency(subtotal, invoice.currency))
        ),
        invoice.taxRate > 0
          ? React.createElement(
              View,
              { style: styles.totalsRow },
              React.createElement(Text, { style: styles.totalsLabel }, `Tax (${invoice.taxRate}%)`),
              React.createElement(Text, { style: styles.totalsValue }, formatCurrency(taxAmount, invoice.currency))
            )
          : null,
        React.createElement(View, { style: styles.totalsDivider }),
        React.createElement(
          View,
          { style: styles.grandTotalRow },
          React.createElement(Text, { style: styles.grandTotalLabel }, "Total Due"),
          React.createElement(Text, { style: styles.grandTotalValue }, formatCurrency(grandTotal, invoice.currency))
        )
      ),

      // Notes
      invoice.notes
        ? React.createElement(
            View,
            { style: styles.notesSection },
            React.createElement(Text, { style: styles.notesLabel }, "NOTES"),
            React.createElement(Text, { style: styles.notesText }, invoice.notes)
          )
        : null,

      // Footer
      React.createElement(
        View,
        { style: styles.footer },
        React.createElement(Text, { style: styles.footerText }, "Thank you for your business"),
        invoice.company.name
          ? React.createElement(
              Text,
              { style: styles.footerCompany },
              `${invoice.company.name}${invoice.company.website ? ` | ${invoice.company.website}` : ""}`
            )
          : null
      )
    )
  );
}
