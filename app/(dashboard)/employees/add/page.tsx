import PageTitle from "@/components/common/PageTitle";
import EmployeeForm from "@/components/employees/EmployeeForm";

export default function AddEmployeePage() {
  return (
    <div className="space-y-8 p-8">
      <PageTitle
        title="Add Employee"
        subtitle="Create a new employee."
      />

      <EmployeeForm />
    </div>
  );
}