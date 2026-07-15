"use client";

import Link from "next/link";
import Badge from "@/components/common/Badge";
import { Task } from "@/types/task";
import { Eye, Pencil, Trash2 } from "lucide-react";

interface Props {
  tasks: Task[];
}

export default function TaskTable({ tasks }: Props) {
  return (
    <div className="overflow-hidden rounded-xl lg:rounded-2xl border border-gray-200 bg-white shadow-sm">

      <div className="w-full overflow-x-auto">

        <table className="min-w-[850px] lg:min-w-full">

          <thead className="bg-gray-50">
            <tr>

              <th className="whitespace-nowrap px-3 py-3 text-left text-xs font-semibold text-gray-700 sm:px-4 sm:py-4 sm:text-sm lg:px-6">
                Task
              </th>

              <th className="whitespace-nowrap px-3 py-3 text-left text-xs font-semibold text-gray-700 sm:px-4 sm:py-4 sm:text-sm lg:px-6">
                Assigned To
              </th>

              <th className="whitespace-nowrap px-3 py-3 text-left text-xs font-semibold text-gray-700 sm:px-4 sm:py-4 sm:text-sm lg:px-6">
                Due Date
              </th>

              <th className="whitespace-nowrap px-3 py-3 text-left text-xs font-semibold text-gray-700 sm:px-4 sm:py-4 sm:text-sm lg:px-6">
                Priority
              </th>

              <th className="whitespace-nowrap px-3 py-3 text-left text-xs font-semibold text-gray-700 sm:px-4 sm:py-4 sm:text-sm lg:px-6">
                Status
              </th>

              <th className="whitespace-nowrap px-3 py-3 text-center text-xs font-semibold text-gray-700 sm:px-4 sm:py-4 sm:text-sm lg:px-6">
                Actions
              </th>

            </tr>
          </thead>

          <tbody>
            {tasks.map((task) => (
              <tr
                key={task.id}
                className="border-t border-gray-100 transition hover:bg-gray-50"
              >

                <td className="px-3 py-3 sm:px-4 sm:py-4 lg:px-6">
                  <div className="min-w-[220px]">

                    <p className="truncate text-sm sm:text-base font-medium text-gray-900">
                      {task.title}
                    </p>

                    <p className="truncate text-xs sm:text-sm text-gray-500">
                      {task.description}
                    </p>

                  </div>
                </td>

                <td className="whitespace-nowrap px-3 py-3 text-xs sm:px-4 sm:py-4 sm:text-sm text-gray-700 lg:px-6">
                  {task.assignedTo}
                </td>

                <td className="whitespace-nowrap px-3 py-3 text-xs sm:px-4 sm:py-4 sm:text-sm text-gray-700 lg:px-6">
                  {task.dueDate}
                </td>

                <td className="whitespace-nowrap px-3 py-3 sm:px-4 sm:py-4 lg:px-6">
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
                </td>

                <td className="whitespace-nowrap px-3 py-3 sm:px-4 sm:py-4 lg:px-6">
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
                </td>

                <td className="px-3 py-3 sm:px-4 sm:py-4 lg:px-6">
                  <div className="flex items-center justify-center gap-2 sm:gap-3 whitespace-nowrap">

                    <Link href={`/tasks/${task.id}`}>
                      <Eye
                        size={18}
                        className="cursor-pointer text-blue-600 transition hover:text-blue-800"
                      />
                    </Link>

                    <Link href={`/tasks/edit/${task.id}`}>
                      <Pencil
                        size={18}
                        className="cursor-pointer text-amber-600 transition hover:text-amber-800"
                      />
                    </Link>

                    <button>
                      <Trash2
                        size={18}
                        className="cursor-pointer text-red-600 transition hover:text-red-800"
                      />
                    </button>

                  </div>
                </td>

              </tr>
            ))}
          </tbody>

        </table>

      </div>

    </div>
  );
}