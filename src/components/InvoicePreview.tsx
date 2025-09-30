"use client";

import { Invoice } from "@/lib/types";
import { InvoiceTotals } from "@/lib/calculations";
import { calcLineTotal, formatCurrency } from "@/lib/calculations";
import { format, parseISO } from "date-fns";

interface InvoicePreviewProps {
  invoice: Invoice;
  totals: InvoiceTotals;
}

function formatDate(dateStr: string): string {
  try {
    return format(parseISO(dateStr), "MMM dd, yyyy");
  } catch {
    return dateStr;
  }
}

export default function InvoicePreview({ invoice, totals }: InvoicePreviewProps) {
  const hasCompany = invoice.company.name || invoice.company.email;
  const hasClient = invoice.client.name || invoice.client.email;

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden print:shadow-none print:border-none">
      {/* Preview Label */}
      <div className="bg-gray-50 px-5 py-2 border-b border-gray-100 print:hidden">
        <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
          Live Preview
        </span>
      </div>

      {/* Invoice Document */}
      <div className="p-8 space-y-8 min-h-[800px]">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 tracking-tight">
              INVOICE
            </h1>
            <p className="text-sm font-mono text-primary-600 mt-1">
              {invoice.invoiceNumber || "INV-000000"}
            </p>
          </div>

          <div className="text-right text-sm text-gray-500 space-y-0.5">
            <div>
              <span className="text-gray-400">Issued: </span>
              <span className="text-gray-700">{formatDate(invoice.issueDate)}</span>
            </div>
            <div>
              <span className="text-gray-400">Due: </span>
              <span className="text-gray-700 font-medium">{formatDate(invoice.dueDate)}</span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-1 bg-gradient-to-r from-primary-500 to-primary-300 rounded-full" />

        {/* Company & Client */}
        <div className="grid grid-cols-2 gap-8">
          {/* From */}
          <div className="space-y-1">
            <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">
              From
            </p>
            {hasCompany ? (
              <>
                <p className="text-sm font-semibold text-gray-800">
                  {invoice.company.name}
                </p>
                {invoice.company.address && (
                  <p className="text-xs text-gray-500">{invoice.company.address}</p>
                )}
                {invoice.company.city && (
                  <p className="text-xs text-gray-500">{invoice.company.city}</p>
                )}
                {invoice.company.phone && (
                  <p className="text-xs text-gray-500">{invoice.company.phone}</p>
                )}
                {invoice.company.email && (
                  <p className="text-xs text-gray-500">{invoice.company.email}</p>
                )}
                {invoice.company.website && (
                  <p className="text-xs text-gray-400">{invoice.company.website}</p>
                )}
              </>
            ) : (
              <p className="text-xs text-gray-300 italic">Your company details</p>
            )}
          </div>

          {/* To */}
          <div className="space-y-1">
            <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">
              Bill To
            </p>
            {hasClient ? (
              <>
                <p className="text-sm font-semibold text-gray-800">
                  {invoice.client.name}
                </p>
                {invoice.client.address && (
                  <p className="text-xs text-gray-500">{invoice.client.address}</p>
                )}
                {invoice.client.city && (
                  <p className="text-xs text-gray-500">{invoice.client.city}</p>
                )}
                {invoice.client.phone && (
                  <p className="text-xs text-gray-500">{invoice.client.phone}</p>
                )}
                {invoice.client.email && (
                  <p className="text-xs text-gray-500">{invoice.client.email}</p>
                )}
              </>
            ) : (
              <p className="text-xs text-gray-300 italic">Client details</p>
            )}
          </div>
        </div>

        {/* Items Table */}
        <div>
          {/* Table Header */}
          <div className="grid grid-cols-12 gap-2 py-2.5 px-3 bg-gray-50 rounded-t-lg border border-gray-100">
            <div className="col-span-5 text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
              Description
            </div>
            <div className="col-span-2 text-[10px] font-semibold text-gray-500 uppercase tracking-wider text-right">
              Qty
            </div>
            <div className="col-span-2 text-[10px] font-semibold text-gray-500 uppercase tracking-wider text-right">
              Price
            </div>
            <div className="col-span-3 text-[10px] font-semibold text-gray-500 uppercase tracking-wider text-right">
              Amount
            </div>
          </div>

          {/* Table Rows */}
          <div className="border-x border-gray-100">
            {invoice.items.map((item, index) => {
              const lineTotal = calcLineTotal(item);
              const isLast = index === invoice.items.length - 1;

              return (
                <div
                  key={item.id}
                  className={`grid grid-cols-12 gap-2 py-3 px-3 ${
                    !isLast ? "border-b border-gray-50" : ""
                  }`}
                >
                  <div className="col-span-5 text-sm text-gray-700">
                    {item.description || (
                      <span className="text-gray-300 italic">No description</span>
                    )}
                  </div>
                  <div className="col-span-2 text-sm text-gray-600 text-right">
                    {item.quantity}
                  </div>
                  <div className="col-span-2 text-sm text-gray-600 text-right">
                    {formatCurrency(item.unitPrice, invoice.currency)}
                  </div>
                  <div className="col-span-3 text-sm font-medium text-gray-700 text-right">
                    {formatCurrency(lineTotal, invoice.currency)}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Totals */}
          <div className="border border-gray-100 rounded-b-lg bg-gray-50 px-3 py-3 space-y-1.5">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Subtotal</span>
              <span className="text-gray-700 font-medium">
                {formatCurrency(totals.subtotal, invoice.currency)}
              </span>
            </div>

            {invoice.taxRate > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Tax ({invoice.taxRate}%)</span>
                <span className="text-gray-700 font-medium">
                  {formatCurrency(totals.taxAmount, invoice.currency)}
                </span>
              </div>
            )}

            <div className="flex justify-between text-lg font-bold border-t border-gray-200 pt-2 mt-2">
              <span className="text-gray-800">Total Due</span>
              <span className="text-primary-600">
                {formatCurrency(totals.grandTotal, invoice.currency)}
              </span>
            </div>
          </div>
        </div>

        {/* Notes */}
        {invoice.notes && (
          <div className="space-y-1.5">
            <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">
              Notes
            </p>
            <p className="text-xs text-gray-500 leading-relaxed whitespace-pre-wrap">
              {invoice.notes}
            </p>
          </div>
        )}

        {/* Footer */}
        <div className="pt-6 border-t border-gray-100 text-center">
          <p className="text-xs text-gray-400">
            Thank you for your business
          </p>
          {invoice.company.name && (
            <p className="text-xs text-gray-300 mt-0.5">
              {invoice.company.name}
              {invoice.company.website && ` | ${invoice.company.website}`}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
