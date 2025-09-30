"use client";

import { Invoice } from "@/lib/types";

interface InvoiceActionsProps {
  invoice: Invoice;
  onNewInvoice: () => void;
  onSaveDraft: () => boolean;
}

export default function InvoiceActions({
  invoice,
  onNewInvoice,
  onSaveDraft,
}: InvoiceActionsProps) {
  const handleDownloadPDF = async () => {
    try {
      const res = await fetch("/api/generate-pdf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(invoice),
      });

      if (!res.ok) {
        throw new Error("Failed to generate PDF");
      }

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${invoice.invoiceNumber || "invoice"}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("PDF generation error:", err);
      alert("Failed to generate PDF. Please try again.");
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleSaveDraft = () => {
    const success = onSaveDraft();
    if (success) {
      alert("Draft saved successfully!");
    } else {
      alert("Failed to save draft.");
    }
  };

  const handleNewInvoice = () => {
    const confirmed = window.confirm(
      "Create a new invoice? Unsaved changes will be lost."
    );
    if (confirmed) {
      onNewInvoice();
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      {/* Download PDF */}
      <button
        type="button"
        onClick={handleDownloadPDF}
        className="inline-flex items-center gap-2 px-4 py-2.5 bg-primary-600 text-white
                   text-sm font-medium rounded-lg hover:bg-primary-700 focus:outline-none
                   focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-colors shadow-sm"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
          <path
            fillRule="evenodd"
            d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
            clipRule="evenodd"
          />
        </svg>
        Download PDF
      </button>

      {/* Print */}
      <button
        type="button"
        onClick={handlePrint}
        className="inline-flex items-center gap-2 px-4 py-2.5 bg-white text-gray-700
                   text-sm font-medium rounded-lg border border-gray-200 hover:bg-gray-50
                   focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
                   transition-colors shadow-sm"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
          <path
            fillRule="evenodd"
            d="M5 4v3H4a2 2 0 00-2 2v3a2 2 0 002 2h1v2a2 2 0 002 2h6a2 2 0 002-2v-2h1a2 2 0 002-2V9a2 2 0 00-2-2h-1V4a2 2 0 00-2-2H7a2 2 0 00-2 2zm8 0H7v3h6V4zm0 8H7v4h6v-4z"
            clipRule="evenodd"
          />
        </svg>
        Print
      </button>

      {/* Save Draft */}
      <button
        type="button"
        onClick={handleSaveDraft}
        className="inline-flex items-center gap-2 px-4 py-2.5 bg-white text-gray-700
                   text-sm font-medium rounded-lg border border-gray-200 hover:bg-gray-50
                   focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
                   transition-colors shadow-sm"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
          <path d="M7.707 10.293a1 1 0 10-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 11.586V6h5a2 2 0 012 2v7a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2h5v5.586l-1.293-1.293zM9 4a1 1 0 012 0v2H9V4z" />
        </svg>
        Save Draft
      </button>

      {/* New Invoice */}
      <button
        type="button"
        onClick={handleNewInvoice}
        className="inline-flex items-center gap-2 px-4 py-2.5 bg-white text-gray-700
                   text-sm font-medium rounded-lg border border-gray-200 hover:bg-gray-50
                   focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
                   transition-colors shadow-sm"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
          <path
            fillRule="evenodd"
            d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
            clipRule="evenodd"
          />
        </svg>
        New Invoice
      </button>
    </div>
  );
}
