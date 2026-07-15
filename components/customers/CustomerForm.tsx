"use client";

import { useState } from "react";

import Button from "@/components/common/Button";
import Input from "@/components/common/Input";
import Card from "@/components/common/Card";

interface CustomerFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  city: string;
  status: string;
}

interface Props {
  defaultValues?: CustomerFormData;
  onSubmit?: (data: CustomerFormData) => void;
}

export default function CustomerForm({
  defaultValues,
  onSubmit,
}: Props) {
  const [formData, setFormData] = useState<CustomerFormData>({
    firstName: defaultValues?.firstName ?? "",
    lastName: defaultValues?.lastName ?? "",
    email: defaultValues?.email ?? "",
    phone: defaultValues?.phone ?? "",
    company: defaultValues?.company ?? "",
    city: defaultValues?.city ?? "",
    status: defaultValues?.status ?? "Active",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (onSubmit) {
      onSubmit(formData);
    } else {
      console.log(formData);
    }
  };

  return (
    <Card
      title="Customer Information"
      subtitle="Fill all required details"
    >
      <form
        onSubmit={handleSubmit}
        className="space-y-5 sm:space-y-6"
      >
        {/* Form Fields */}
        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 md:gap-6">

          <Input
            label="First Name"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            placeholder="Enter first name"
          />

          <Input
            label="Last Name"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            placeholder="Enter last name"
          />

          <Input
            label="Email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter email"
          />

          <Input
            label="Phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+91 9876543210"
          />

          <Input
            label="Company"
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder="Company name"
          />

          <Input
            label="City"
            name="city"
            value={formData.city}
            onChange={handleChange}
            placeholder="City"
          />

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Status
            </label>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="h-11 sm:h-12 w-full rounded-xl border border-slate-300 bg-white px-3 sm:px-4 text-sm sm:text-base outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
            >
              <option>Active</option>
              <option>Pending</option>
              <option>Inactive</option>
            </select>
          </div>

        </div>

        {/* Buttons */}
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end sm:gap-4">

          <Button
            type="button"
            variant="outline"
            className="w-full sm:w-auto"
          >
            Cancel
          </Button>

          <Button
            type="submit"
            className="w-full sm:w-auto"
          >
            Save Customer
          </Button>

        </div>

      </form>
    </Card>
  );
}