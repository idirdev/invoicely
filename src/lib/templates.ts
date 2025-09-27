import { Invoice, CompanyInfo, ClientInfo, LineItem } from "./types";
import { format } from "date-fns";

/**
 * Generate a unique invoice number with prefix and timestamp.
 * Format: INV-YYYYMMDD-XXXX where XXXX is a random 4-digit number.
 */
export function generateInvoiceNumber(): string {
  const dateStr = format(new Date(), "yyyyMMdd");
  const random = Math.floor(1000 + Math.random() * 9000);
  return `INV-${dateStr}-${random}`;
}

/**
 * Generate a unique ID for a line item.
 */
export function generateLineItemId(): string {
  return `item-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`;
}

/**
 * Default company info template.
 */
export function getDefaultCompany(): CompanyInfo {
  return {
    name: "",
    address: "",
    city: "",
    phone: "",
    email: "",
    website: "",
  };
}

/**
 * Default client info template.
 */
export function getDefaultClient(): ClientInfo {
  return {
    name: "",
    email: "",
    address: "",
    city: "",
    phone: "",
  };
}

/**
 * Create a blank line item with default values.
 */
export function createBlankLineItem(): LineItem {
  return {
    id: generateLineItemId(),
    description: "",
    quantity: 1,
    unitPrice: 0,
  };
}

/**
 * Create a complete default invoice.
 */
export function createDefaultInvoice(): Invoice {
  const today = new Date();
  const dueDate = new Date(today);
  dueDate.setDate(dueDate.getDate() + 30);

  return {
    invoiceNumber: generateInvoiceNumber(),
    issueDate: format(today, "yyyy-MM-dd"),
    dueDate: format(dueDate, "yyyy-MM-dd"),
    company: getDefaultCompany(),
    client: getDefaultClient(),
    items: [createBlankLineItem()],
    notes: "",
    taxRate: 0,
    currency: "USD",
  };
}

/**
 * Sample invoice for demonstration purposes.
 */
export function createSampleInvoice(): Invoice {
  const today = new Date();
  const dueDate = new Date(today);
  dueDate.setDate(dueDate.getDate() + 30);

  return {
    invoiceNumber: generateInvoiceNumber(),
    issueDate: format(today, "yyyy-MM-dd"),
    dueDate: format(dueDate, "yyyy-MM-dd"),
    company: {
      name: "Acme Design Studio",
      address: "123 Creative Blvd, Suite 400",
      city: "San Francisco, CA 94102",
      phone: "(415) 555-0123",
      email: "billing@acmedesign.co",
      website: "www.acmedesign.co",
    },
    client: {
      name: "TechCorp Industries",
      email: "accounts@techcorp.com",
      address: "456 Enterprise Way",
      city: "Austin, TX 73301",
      phone: "(512) 555-0456",
    },
    items: [
      {
        id: generateLineItemId(),
        description: "Website Redesign - Homepage",
        quantity: 1,
        unitPrice: 2500,
      },
      {
        id: generateLineItemId(),
        description: "UI/UX Design - 5 pages",
        quantity: 5,
        unitPrice: 800,
      },
      {
        id: generateLineItemId(),
        description: "Frontend Development (hours)",
        quantity: 40,
        unitPrice: 125,
      },
    ],
    notes: "Payment is due within 30 days. Late payments are subject to a 1.5% monthly fee. Thank you for your business!",
    taxRate: 10,
    currency: "USD",
  };
}
