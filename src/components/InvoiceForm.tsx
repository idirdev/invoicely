"use client";

import { Invoice, LineItem, CompanyInfo as CompanyInfoType, ClientInfo as ClientInfoType } from "@/lib/types";
import { InvoiceTotals } from "@/lib/calculations";
import { formatCurrency } from "@/lib/calculations";
import CompanyInfo from "./CompanyInfo";
import ClientInfo from "./ClientInfo";
import LineItemRow from "./LineItemRow";
import InvoiceActions from "./InvoiceActions";

interface InvoiceFormProps {
  invoice: Invoice;
  totals: InvoiceTotals;
  onUpdateCompany: (field: keyof CompanyInfoType, value: string) => void;
  onUpdateClient: (field: keyof ClientInfoType, value: string) => void;
  onUpdateField: (field: "invoiceNumber" | "issueDate" | "dueDate" | "notes" | "taxRate" | "currency", value: string | number) => void;
  onAddLineItem: () => void;
  onRemoveLineItem: (id: string) => void;
  onUpdateLineItem: (id: string, field: keyof Omit<LineItem, "id">, value: string | number) => void;
  onNewInvoice: () => void;
  onSaveDraft: () => boolean;
  onRegenerateNumber: () => void;
}

export default function InvoiceForm({
  invoice,
  totals,
  onUpdateCompany,
  onUpdateClient,
  onUpdateField,
  onAddLineItem,
  onRemoveLineItem,
  onUpdateLineItem,
  onNewInvoice,
  onSaveDraft,
  onRegenerateNumber,
}: InvoiceFormProps) {
  return (
    <div className="space-y-6">
      {/* Actions Bar */}
      <InvoiceActions
        invoice={invoice}
        onNewInvoice={onNewInvoice}
        onSaveDraft={onSaveDraft}
      />

      {/* Invoice Details */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 space-y-4">
        <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">
          Invoice Details
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Invoice Number
            </label>
            <div className="flex gap-1">
              <input
                type="text"
                value={invoice.invoiceNumber}
                onChange={(e) => onUpdateField("invoiceNumber", e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm font-mono
                           focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                           transition-shadow"
              />
              <button
                type="button"
                onClick={onRegenerateNumber}
                className="px-2 py-2 border border-gray-200 rounded-lg text-gray-400
                           hover:text-primary-600 hover:border-primary-300 transition-colors"
                title="Generate new number"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                  <path
                    fillRule="evenodd"
                    d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Issue Date
            </label>
            <input
              type="date"
              value={invoice.issueDate}
              onChange={(e) => onUpdateField("issueDate", e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm
                         focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                         transition-shadow"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Due Date
            </label>
            <input
              type="date"
              value={invoice.dueDate}
              onChange={(e) => onUpdateField("dueDate", e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm
                         focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                         transition-shadow"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Currency
            </label>
            <select
              value={invoice.currency}
              onChange={(e) => onUpdateField("currency", e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white
                         focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                         transition-shadow"
            >
              <option value="USD">USD - US Dollar</option>
              <option value="EUR">EUR - Euro</option>
              <option value="GBP">GBP - British Pound</option>
              <option value="CAD">CAD - Canadian Dollar</option>
              <option value="AUD">AUD - Australian Dollar</option>
              <option value="JPY">JPY - Japanese Yen</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Tax Rate (%)
            </label>
            <input
              type="number"
              value={invoice.taxRate || ""}
              onChange={(e) => onUpdateField("taxRate", parseFloat(e.target.value) || 0)}
              min="0"
              max="100"
              step="0.5"
              placeholder="0"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm
                         focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                         placeholder:text-gray-300 transition-shadow"
            />
          </div>
        </div>
      </div>

      {/* Company & Client */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <CompanyInfo company={invoice.company} onChange={onUpdateCompany} />
        </div>
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <ClientInfo client={invoice.client} onChange={onUpdateClient} />
        </div>
      </div>

      {/* Line Items */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 space-y-3">
        <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">
          Line Items
        </h3>

        {/* Header */}
        <div className="grid grid-cols-12 gap-2 text-xs font-medium text-gray-400 uppercase tracking-wider px-1">
          <div className="col-span-5">Description</div>
          <div className="col-span-2 text-right">Qty</div>
          <div className="col-span-2 text-right">Price</div>
          <div className="col-span-2 text-right">Total</div>
          <div className="col-span-1"></div>
        </div>

        {/* Rows */}
        <div className="space-y-2">
          {invoice.items.map((item) => (
            <LineItemRow
              key={item.id}
              item={item}
              currency={invoice.currency}
              canDelete={invoice.items.length > 1}
              onUpdate={onUpdateLineItem}
              onRemove={onRemoveLineItem}
            />
          ))}
        </div>

        {/* Add Item Button */}
        <button
          type="button"
          onClick={onAddLineItem}
          className="w-full py-2.5 border-2 border-dashed border-gray-200 rounded-lg text-sm
                     text-gray-400 hover:text-primary-600 hover:border-primary-300
                     transition-colors flex items-center justify-center gap-1.5"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
            <path
              fillRule="evenodd"
              d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
              clipRule="evenodd"
            />
          </svg>
          Add Line Item
        </button>

        {/* Totals */}
        <div className="border-t border-gray-100 pt-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Subtotal</span>
            <span className="font-medium text-gray-700">
              {formatCurrency(totals.subtotal, invoice.currency)}
            </span>
          </div>

          {invoice.taxRate > 0 && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Tax ({invoice.taxRate}%)</span>
              <span className="font-medium text-gray-700">
                {formatCurrency(totals.taxAmount, invoice.currency)}
              </span>
            </div>
          )}

          <div className="flex justify-between text-base font-semibold border-t border-gray-100 pt-2">
            <span className="text-gray-800">Total</span>
            <span className="text-primary-600">
              {formatCurrency(totals.grandTotal, invoice.currency)}
            </span>
          </div>
        </div>
      </div>

      {/* Notes */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 space-y-3">
        <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">
          Notes
        </h3>
        <textarea
          value={invoice.notes}
          onChange={(e) => onUpdateField("notes", e.target.value)}
          rows={3}
          placeholder="Payment terms, thank you message, or additional notes..."
          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm resize-none
                     focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                     placeholder:text-gray-300 transition-shadow"
        />
      </div>
    </div>
  );
}
