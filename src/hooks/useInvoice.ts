"use client";

import { useState, useCallback, useMemo } from "react";
import { Invoice, LineItem, CompanyInfo, ClientInfo } from "@/lib/types";
import { calcInvoiceTotals } from "@/lib/calculations";
import { InvoiceTotals } from "@/lib/types";
import { createDefaultInvoice, createBlankLineItem, generateInvoiceNumber } from "@/lib/templates";

export function useInvoice() {
  const [invoice, setInvoice] = useState<Invoice>(createDefaultInvoice);

  // --- Totals (memoized) ---
  const totals: InvoiceTotals = useMemo(() => {
    return calcInvoiceTotals(invoice);
  }, [invoice]);

  // --- Company ---
  const updateCompany = useCallback((field: keyof CompanyInfo, value: string) => {
    setInvoice((prev) => ({
      ...prev,
      company: { ...prev.company, [field]: value },
    }));
  }, []);

  // --- Client ---
  const updateClient = useCallback((field: keyof ClientInfo, value: string) => {
    setInvoice((prev) => ({
      ...prev,
      client: { ...prev.client, [field]: value },
    }));
  }, []);

  // --- Invoice-level fields ---
  const updateField = useCallback(
    (field: keyof Pick<Invoice, "invoiceNumber" | "issueDate" | "dueDate" | "notes" | "taxRate" | "currency">, value: string | number) => {
      setInvoice((prev) => ({ ...prev, [field]: value }));
    },
    []
  );

  // --- Line Items ---
  const addLineItem = useCallback(() => {
    setInvoice((prev) => ({
      ...prev,
      items: [...prev.items, createBlankLineItem()],
    }));
  }, []);

  const removeLineItem = useCallback((id: string) => {
    setInvoice((prev) => {
      const filtered = prev.items.filter((item) => item.id !== id);
      // Always keep at least one line item
      if (filtered.length === 0) {
        return { ...prev, items: [createBlankLineItem()] };
      }
      return { ...prev, items: filtered };
    });
  }, []);

  const updateLineItem = useCallback(
    (id: string, field: keyof Omit<LineItem, "id">, value: string | number) => {
      setInvoice((prev) => ({
        ...prev,
        items: prev.items.map((item) =>
          item.id === id ? { ...item, [field]: value } : item
        ),
      }));
    },
    []
  );

  // --- Actions ---
  const resetInvoice = useCallback(() => {
    setInvoice(createDefaultInvoice());
  }, []);

  const loadInvoice = useCallback((data: Invoice) => {
    setInvoice(data);
  }, []);

  const saveDraft = useCallback(() => {
    try {
      const key = `invoicely-draft-${invoice.invoiceNumber}`;
      localStorage.setItem(key, JSON.stringify(invoice));
      localStorage.setItem("invoicely-last-draft", key);
      return true;
    } catch {
      return false;
    }
  }, [invoice]);

  const loadLastDraft = useCallback(() => {
    try {
      const lastKey = localStorage.getItem("invoicely-last-draft");
      if (!lastKey) return false;
      const data = localStorage.getItem(lastKey);
      if (!data) return false;
      const parsed = JSON.parse(data) as Invoice;
      setInvoice(parsed);
      return true;
    } catch {
      return false;
    }
  }, []);

  const regenerateInvoiceNumber = useCallback(() => {
    setInvoice((prev) => ({
      ...prev,
      invoiceNumber: generateInvoiceNumber(),
    }));
  }, []);

  return {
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
    loadLastDraft,
    regenerateInvoiceNumber,
  };
}
