"use client";

import { ClientInfo as ClientInfoType } from "@/lib/types";

interface ClientInfoProps {
  client: ClientInfoType;
  onChange: (field: keyof ClientInfoType, value: string) => void;
}

export default function ClientInfo({ client, onChange }: ClientInfoProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">
        Bill To
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-gray-500 mb-1">
            Client Name
          </label>
          <input
            type="text"
            value={client.name}
            onChange={(e) => onChange("name", e.target.value)}
            placeholder="TechCorp Industries"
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
            value={client.email}
            onChange={(e) => onChange("email", e.target.value)}
            placeholder="accounts@techcorp.com"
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
            value={client.phone}
            onChange={(e) => onChange("phone", e.target.value)}
            placeholder="(512) 555-0456"
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm
                       focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                       placeholder:text-gray-300 transition-shadow"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">
            Address
          </label>
          <input
            type="text"
            value={client.address}
            onChange={(e) => onChange("address", e.target.value)}
            placeholder="456 Enterprise Way"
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
            value={client.city}
            onChange={(e) => onChange("city", e.target.value)}
            placeholder="Austin, TX 73301"
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm
                       focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                       placeholder:text-gray-300 transition-shadow"
          />
        </div>
      </div>
    </div>
  );
}
