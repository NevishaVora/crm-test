"use client";

import { useState } from "react";
import Card from "@/components/common/Card";
import Input from "@/components/common/Input";
import Button from "@/components/common/Button";

export default function LeadForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    source: "",
    value: "",
    assignedTo: "",
    status: "Qualified",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <Card
      title="Lead Information"
      subtitle="Fill all required details"
    >
      <form className="space-y-5 sm:space-y-6">

        {/* Form Fields */}
        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 md:gap-6">

          <Input
            label="Full Name"
            name="fullName"
            placeholder="Enter your name"
            value={formData.fullName}
            onChange={handleChange}
          />

          <Input
            label="Email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
          />

          <Input
            label="Phone"
            name="phone"
            placeholder="Enter your number"
            value={formData.phone}
            onChange={handleChange}
          />

          <Input
            label="Company"
            name="company"
            placeholder="Enter your company"
            value={formData.company}
            onChange={handleChange}
          />

        </div>

        {/* Buttons */}
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end sm:gap-4">

          <Button
            variant="outline"
            className="w-full sm:w-auto"
          >
            Cancel
          </Button>

          <Button
            type="submit"
            className="w-full sm:w-auto"
          >
            Save Lead
          </Button>

        </div>

      </form>
    </Card>
  );
}