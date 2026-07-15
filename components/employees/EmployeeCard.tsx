import Badge from "@/components/common/Badge";
import Card from "@/components/common/Card";

interface Props {
  name: string;
  department: string;
  designation: string;
  salary: number;
  status: string;
}

export default function EmployeeCard({
  name,
  department,
  designation,
  salary,
  status,
}: Props) {
  return (
    <Card>
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

        <div className="min-w-0 flex-1">
          <h2 className="truncate text-lg sm:text-xl font-bold text-slate-900">
            {name}
          </h2>

          <p className="mt-1 text-sm sm:text-base text-slate-500">
            {designation}
          </p>
        </div>

        <div className="self-start">
          <Badge
            variant={
              status === "Active"
                ? "success"
                : status === "On Leave"
                ? "warning"
                : "danger"
            }
          >
            {status}
          </Badge>
        </div>

      </div>

      {/* Department */}
      <div className="mt-5 sm:mt-6 space-y-1 sm:space-y-2">

        <p className="text-sm sm:text-base text-slate-500">
          Department
        </p>

        <h3 className="text-base sm:text-lg font-semibold">
          {department}
        </h3>

      </div>

      {/* Salary */}
      <div className="mt-4 sm:mt-5">

        <p className="text-sm sm:text-base text-slate-500">
          Salary
        </p>

        <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-blue-600 break-words">
          ₹ {salary.toLocaleString()}
        </h2>

      </div>
    </Card>
  );
}