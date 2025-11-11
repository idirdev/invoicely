# Invoicely

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38bdf8?logo=tailwindcss)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)

A professional invoice generator with live preview and PDF export. Create, customize, and download polished invoices in seconds.

## Features

- **Create Invoices** - Fill in company info, client details, and line items through an intuitive form
- **Line Items Management** - Add, remove, and edit line items with description, quantity, and unit price
- **Auto-Calculations** - Subtotal, tax, and grand total update in real time as you type
- **PDF Export** - Download production-ready PDF invoices generated server-side with @react-pdf/renderer
- **Live Preview** - See your invoice update instantly as you fill in the form, side by side
- **Invoice Templates** - Load sample data to get started quickly, auto-generated invoice numbers
- **Save Drafts** - Save and restore invoice drafts from local storage
- **Multi-Currency** - Support for USD, EUR, GBP, CAD, AUD, and JPY
- **Print Ready** - Optimized print styles for direct browser printing
- **Responsive** - Works on desktop and tablet with a clean, modern UI

## Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **PDF Generation**: [@react-pdf/renderer](https://react-pdf.org/)
- **Date Handling**: [date-fns](https://date-fns.org/)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm, yarn, or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/idirdev/invoicely.git
cd invoicely

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/
│   ├── api/generate-pdf/   # PDF generation API route
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Main page
├── components/
│   ├── ClientInfo.tsx       # Client details form
│   ├── CompanyInfo.tsx      # Company details form
│   ├── InvoiceActions.tsx   # Action buttons (PDF, Print, Save, New)
│   ├── InvoiceForm.tsx      # Main invoice form
│   ├── InvoicePreview.tsx   # Live invoice preview
│   └── LineItemRow.tsx      # Individual line item row
├── hooks/
│   └── useInvoice.ts        # Invoice state management hook
└── lib/
    ├── calculations.ts      # Price calculation utilities
    ├── pdf-generator.ts     # React-PDF document component
    ├── templates.ts         # Invoice templates and defaults
    └── types.ts             # TypeScript type definitions
```

## License

This project is licensed under the MIT License.

---

## 🇫🇷 Français

Générateur de factures professionnel avec aperçu en direct et export PDF. Créez, personnalisez et téléchargez des factures soignées en quelques secondes.

### Fonctionnalités

- **Créer des factures** — Remplissez les informations de l'entreprise, du client et les lignes d'articles
- **Gestion des lignes** — Ajoutez, supprimez et modifiez les articles avec description, quantité et prix
- **Calculs automatiques** — Sous-total, taxe et total mis à jour en temps réel
- **Export PDF** — Téléchargez des factures PDF prêtes à l'emploi générées côté serveur
- **Aperçu en direct** — Visualisez votre facture instantanément côté formulaire
- **Multi-devise** — Support USD, EUR, GBP, CAD, AUD et JPY

### Démarrage rapide

```bash
npm install
npm run dev
```
