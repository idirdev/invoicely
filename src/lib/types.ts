export interface LineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface CompanyInfo {
  name: string;
  address: string;
  city: string;
  phone: string;
  email: string;
  website: string;
}

export interface ClientInfo {
  name: string;
  email: string;
  address: string;
  city: string;
  phone: string;
}

export interface Invoice {
  invoiceNumber: string;
  issueDate: string;
  dueDate: string;
  company: CompanyInfo;
  client: ClientInfo;
  items: LineItem[];
  notes: string;
  taxRate: number;
  currency: string;
}

export interface InvoiceTotals {
  subtotal: number;
  taxAmount: number;
  grandTotal: number;
}
