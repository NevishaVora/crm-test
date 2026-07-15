"use client";

import { useState } from "react";

import Button from "@/components/common/Button";
import Card from "@/components/common/Card";
import Input from "@/components/common/Input";
import Select from "@/components/common/Select";

interface EmployeeFormData {
  fullName: string;
  email: string;
  phone: string;
  department: string;
  designation: string;
  salary: string;
  status: string;
}

interface Props {
  defaultValues?: EmployeeFormData;
  onSubmit?: (data: EmployeeFormData) => void;
}

export default function EmployeeForm({
  defaultValues,
  onSubmit,
}: Props) {
  const [formData, setFormData] =
    useState<EmployeeFormData>({
      fullName: defaultValues?.fullName ?? "",
      email: defaultValues?.email ?? "",
      phone: defaultValues?.phone ?? "",
      department: defaultValues?.department ?? "",
      designation: defaultValues?.designation ?? "",
      salary: defaultValues?.salary ?? "",
      status: defaultValues?.status ?? "Active",
    });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <Card
      title="Employee Information"
      subtitle="Fill employee details"
    >
      <form
        className="space-y-5 sm:space-y-6"
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit?.(formData);
        }}
      >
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
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
          />

          <Input
            label="Phone"
            name="phone"
            placeholder="Enter your phone"
            value={formData.phone}
            onChange={handleChange}
          />

          <Input
            label="Department"
            name="department"
            placeholder="Enter your department"
            value={formData.department}
            onChange={handleChange}
          />

          <Input
            label="Designation"
            name="designation"
            placeholder="Enter your designation"
            value={formData.designation}
            onChange={handleChange}
          />

          <Input
            label="Salary"
            name="salary"
            placeholder="Enter your salary"
            value={formData.salary}
            onChange={handleChange}
          />

          <Select
            label="Status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            options={[
              {
                label: "Active",
                value: "Active",
              },
              {
                label: "Inactive",
                value: "Inactive",
              },
              {
                label: "On Leave",
                value: "On Leave",
              },
            ]}
          />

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
            Save Employee
          </Button>

        </div>

      </form>
    </Card>
  );
}