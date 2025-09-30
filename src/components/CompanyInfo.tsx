"use client";

import { CompanyInfo as CompanyInfoType } from "@/lib/types";

interface CompanyInfoProps {
  company: CompanyInfoType;
  onChange: (field: keyof CompanyInfoType, value: string) => void;
}

export default function CompanyInfo({ company, onChange }: CompanyInfoProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">
        Your Company
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-gray-500 mb-1">
            Company Name
          </label>
          <input
            type="text"
            value={company.name}
            onChange={(e) => onChange("name", e.target.value)}
            placeholder="Acme Design Studio"
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm
                       focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                       placeholder:text-gray-300 transition-shadow"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-gray-500 mb-1">
            Address
          </label>
          <input
            type="text"
            value={company.address}
            onChange={(e) => onChange("address", e.target.value)}
            placeholder="123 Creative Blvd, Suite 400"
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm
                       focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                       placeholder:text-gray-300 transition-shadow"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">
            City / State / ZIP
          </label>
          <input
            type="text"
            value={company.city}
            onChange={(e) => onChange("city", e.target.value)}
            placeholder="San Francisco, CA 94102"
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm
                       focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                       placeholder:text-gray-300 transition-shadow"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">
            Phone
          </label>
          <input
            type="tel"
            value={company.phone}
            onChange={(e) => onChange("phone", e.target.value)}
            placeholder="(415) 555-0123"
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm
                       focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                       placeholder:text-gray-300 transition-shadow"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">
            Email
          </label>
          <input
            type="email"
            value={company.email}
            onChange={(e) => onChange("email", e.target.value)}
            placeholder="billing@acmedesign.co"
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm
                       focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                       placeholder:text-gray-300 transition-shadow"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">
            Website
          </label>
          <input
            type="text"
            value={company.website}
            onChange={(e) => onChange("website", e.target.value)}
            placeholder="www.acmedesign.co"
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm
                       focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                       placeholder:text-gray-300 transition-shadow"
          />
        </div>
      </div>
    </div>
  );
}
