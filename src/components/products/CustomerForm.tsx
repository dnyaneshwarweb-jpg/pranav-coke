"use client";

import {
  MapPin,
  Phone,
  Store,
  User,
} from "lucide-react";

interface Customer {
  name: string;
  mobile: string;
  shop: string;
  address: string;
}

interface CustomerFormProps {
  customer: Customer;

  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
}

export default function CustomerForm({
  customer,
  onChange,
}: CustomerFormProps) {
  return (
    <div
      id="customer-details"
      className="mx-auto max-w-4xl rounded-3xl border border-gray-200 bg-white p-5 shadow-sm md:p-8"
    >
      {/* Header */}
      <div className="mb-7">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600">
            📝
          </div>

          <div>
            <h3 className="text-xl font-extrabold text-gray-900">
              Your Details
            </h3>

            <p className="text-sm text-gray-500">
              Required for delivery
            </p>
          </div>
        </div>
      </div>

      {/* Fields */}
      <div className="grid gap-5 md:grid-cols-2">
        {/* Name */}
        <div>
          <label
            htmlFor="name"
            className="mb-2 flex items-center gap-2 text-sm font-bold text-gray-700"
          >
            <User
              size={16}
              className="text-red-600"
            />

            Your Name
          </label>

          <input
            id="name"
            name="name"
            type="text"
            value={customer.name}
            onChange={onChange}
            placeholder="Enter your name"
            autoComplete="name"
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-base text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-500/10"
          />
        </div>

        {/* Mobile */}
        <div>
          <label
            htmlFor="mobile"
            className="mb-2 flex items-center gap-2 text-sm font-bold text-gray-700"
          >
            <Phone
              size={16}
              className="text-red-600"
            />

            Mobile Number
          </label>

          <input
            id="mobile"
            name="mobile"
            type="tel"
            value={customer.mobile}
            onChange={onChange}
            placeholder="10-digit mobile number"
            inputMode="numeric"
            maxLength={10}
            autoComplete="tel"
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-base text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-500/10"
          />
        </div>

        {/* Shop */}
        <div className="md:col-span-2">
          <label
            htmlFor="shop"
            className="mb-2 flex items-center gap-2 text-sm font-bold text-gray-700"
          >
            <Store
              size={16}
              className="text-red-600"
            />

            Shop Name
          </label>

          <input
            id="shop"
            name="shop"
            type="text"
            value={customer.shop}
            onChange={onChange}
            placeholder="Enter your shop name"
            autoComplete="organization"
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-base text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-500/10"
          />
        </div>

        {/* Address */}
        <div className="md:col-span-2">
          <label
            htmlFor="address"
            className="mb-2 flex items-center gap-2 text-sm font-bold text-gray-700"
          >
            <MapPin
              size={16}
              className="text-red-600"
            />

            Delivery Address
          </label>

          <textarea
            id="address"
            name="address"
            value={customer.address}
            onChange={onChange}
            placeholder="Enter complete delivery address"
            rows={4}
            autoComplete="street-address"
            className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-base text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-500/10"
          />
        </div>
      </div>
    </div>
  );
}