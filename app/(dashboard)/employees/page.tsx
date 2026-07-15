import Link from "next/link";

import Button from "@/components/common/Button";
import PageTitle from "@/components/common/PageTitle";

import EmployeeTable from "@/components/employees/EmployeeTable";

export default function EmployeesPage() {
  return (
    <div className="space-y-8 p-8">
      <PageTitle
        title="Employees"
        subtitle="Manage all employees."
        action={
          <Link href="/employees/add">
            <Button>
              + Add Employee
            </Button>
          </Link>
        }
      />

      <EmployeeTable />
    </div>
  );
}