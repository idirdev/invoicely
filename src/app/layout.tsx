import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Invoicely - Professional Invoice Generator",
  description:
    "Create professional invoices with live preview and PDF export. Free, fast, and easy to use.",
  keywords: ["invoice", "generator", "pdf", "billing", "freelance"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50">
        {children}
      </body>
    </html>
  );
}
