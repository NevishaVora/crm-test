import Badge from "@/components/common/Badge";
import Card from "@/components/common/Card";
import { Task } from "@/types/task";
import { CalendarDays, User } from "lucide-react";

interface Props {
  task: Task;
}

export default function TaskCard({ task }: Props) {
  return (
    <Card className="p-4 sm:p-5 lg:p-6 hover:shadow-lg transition-all duration-300">

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

        <div className="min-w-0 flex-1">

          <h3 className="truncate text-base sm:text-lg font-semibold text-gray-900">
            {task.title}
          </h3>

          <p className="mt-2 text-sm text-gray-500 leading-6 break-words">
            {task.description}
          </p>

        </div>

        <div className="self-start shrink-0">
          <Badge
            variant={
              task.priority === "High"
                ? "danger"
                : task.priority === "Medium"
                ? "warning"
                : "success"
            }
          >
            {task.priority}
          </Badge>
        </div>

      </div>

      {/* Details */}
      <div className="mt-5 space-y-3">

        <div className="flex items-center gap-2 text-sm text-gray-600">

          <User className="h-4 w-4 shrink-0" />

          <span className="truncate">
            {task.assignedTo}
          </span>

        </div>

        <div className="flex items-center gap-2 text-sm text-gray-600">

          <CalendarDays className="h-4 w-4 shrink-0" />

          <span className="truncate">
            {task.dueDate}
          </span>

        </div>

      </div>

      {/* Footer */}
      <div className="mt-5 sm:mt-6 flex items-center justify-between">

        <Badge
          variant={
            task.status === "Completed"
              ? "success"
              : task.status === "In Progress"
              ? "warning"
              : "secondary"
          }
        >
          {task.status}
        </Badge>

      </div>

    </Card>
  );
}