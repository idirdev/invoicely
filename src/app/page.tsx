"use client";

import { useInvoice } from "@/hooks/useInvoice";
import InvoiceForm from "@/components/InvoiceForm";
import InvoicePreview from "@/components/InvoicePreview";
import { createSampleInvoice } from "@/lib/templates";

export default function HomePage() {
  const {
    invoice,
    totals,
    updateCompany,
    updateClient,
    updateField,
    addLineItem,
    removeLineItem,
    updateLineItem,
    resetInvoice,
    loadInvoice,
    saveDraft,
    regenerateInvoiceNumber,
  } = useInvoice();

  const handleLoadSample = () => {
    loadInvoice(createSampleInvoice());
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Bar */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50 print:hidden">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-white"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <h1 className="text-lg font-bold text-gray-800 tracking-tight">
                Invoicely
              </h1>
              <span className="hidden sm:inline-block text-xs text-gray-400 border-l border-gray-200 pl-3 ml-1">
                Professional Invoice Generator
              </span>
            </div>

            <button
              onClick={handleLoadSample}
              className="text-xs text-primary-600 hover:text-primary-700 font-medium
                         px-3 py-1.5 rounded-md hover:bg-primary-50 transition-colors"
            >
              Load Sample Invoice
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">
          {/* Left: Form */}
          <div className="print:hidden">
            <InvoiceForm
              invoice={invoice}
              totals={totals}
              onUpdateCompany={updateCompany}
              onUpdateClient={updateClient}
              onUpdateField={updateField}
              onAddLineItem={addLineItem}
              onRemoveLineItem={removeLineItem}
              onUpdateLineItem={updateLineItem}
              onNewInvoice={resetInvoice}
              onSaveDraft={saveDraft}
              onRegenerateNumber={regenerateInvoiceNumber}
            />
          </div>

          {/* Right: Preview */}
          <div className="xl:sticky xl:top-20">
            <InvoicePreview invoice={invoice} totals={totals} />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-6 mt-12 print:hidden">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs text-gray-400">
            Built with Next.js, TypeScript, and Tailwind CSS.
            PDF generation powered by @react-pdf/renderer.
          </p>
        </div>
      </footer>
    </div>
  );
}
