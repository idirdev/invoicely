import { NextRequest, NextResponse } from "next/server";
import { renderToBuffer, Document } from "@react-pdf/renderer";
import { InvoicePDF } from "@/lib/pdf-generator";
import { Invoice } from "@/lib/types";
import React from "react";

export async function POST(request: NextRequest) {
  try {
    const invoice: Invoice = await request.json();

    // Validate required fields
    if (!invoice.invoiceNumber) {
      return NextResponse.json(
        { error: "Invoice number is required" },
        { status: 400 }
      );
    }

    if (!invoice.items || invoice.items.length === 0) {
      return NextResponse.json(
        { error: "At least one line item is required" },
        { status: 400 }
      );
    }

    // Generate PDF buffer
    const pdfElement = React.createElement(InvoicePDF, { invoice }) as React.ReactElement<React.ComponentProps<typeof Document>>;
    const buffer = await renderToBuffer(pdfElement);

    // Return PDF as downloadable file
    return new NextResponse(buffer as unknown as BodyInit, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${invoice.invoiceNumber}.pdf"`,
        "Content-Length": String(buffer.length),
      },
    });
  } catch (error) {
    console.error("PDF generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate PDF" },
      { status: 500 }
    );
  }
}
