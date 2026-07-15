"use client";

import { useState } from "react";

import Button from "@/components/common/Button";
import Card from "@/components/common/Card";
import Input from "@/components/common/Input";
import Select from "@/components/common/Select";
import Textarea from "@/components/common/Textarea";

export default function EnquiryForm() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    source: "",
    service: "",
    status: "New",
    remark: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement |
      HTMLSelectElement |
      HTMLTextAreaElement
    >
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <Card
      title="Enquiry Information"
      subtitle="Add customer enquiry"
    >
      <form className="space-y-5 sm:space-y-6">

        {/* Form Fields */}
        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 md:gap-6">

          <Input
            label="Full Name"
            name="fullName"
            placeholder="Enter your name"
            value={form.fullName}
            onChange={handleChange}
          />

          <Input
            label="Email"
            name="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
          />

          <Input
            label="Phone"
            name="phone"
            placeholder="Enter your phone"
            value={form.phone}
            onChange={handleChange}
          />

          <Input
            label="Service"
            name="service"
            placeholder="Enter your service"
            value={form.service}
            onChange={handleChange}
          />

          <Input
            label="Source"
            name="source"
            placeholder="Enter your source"
            value={form.source}
            onChange={handleChange}
          />

          <Select
            label="Status"
            name="status"
            value={form.status}
            onChange={handleChange}
            options={[
              {
                label: "New",
                value: "New",
              },
              {
                label: "Follow Up",
                value: "Follow Up",
              },
              {
                label: "Converted",
                value: "Converted",
              },
            ]}
          />

        </div>

        {/* Remark */}
        <Textarea
          label="Remark"
          name="remark"
          placeholder="Enter remark"
          value={form.remark}
          onChange={handleChange}
        />

        {/* Buttons */}
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end sm:gap-4">

          <Button
            variant="outline"
            type="button"
            className="w-full sm:w-auto"
          >
            Cancel
          </Button>

          <Button
            type="submit"
            className="w-full sm:w-auto"
          >
            Save Enquiry
          </Button>

        </div>

      </form>
    </Card>
  );
}