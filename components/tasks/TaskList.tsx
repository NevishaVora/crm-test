"use client";

import Link from "next/link";
import { Plus, Search } from "lucide-react";

import Button from "@/components/common/Button";
import Input from "@/components/common/Input";

import { tasks } from "@/data/tasks";
import TaskTable from "./TaskTable";

export default function TaskList() {
  return (
    <div className="space-y-5 sm:space-y-6">

      {/* Header */}
      <div className="flex flex-col gap-3 sm:gap-4 md:flex-row md:items-center md:justify-between">

        {/* Search */}
        <div className="w-full md:max-w-sm">
          <Input
            placeholder="Search task..."
            leftIcon={<Search size={18} />}
          />
        </div>

        {/* Add Button */}
        <Link
          href="/tasks/add"
          className="w-full md:w-auto"
        >
          <Button className="flex w-full md:w-auto items-center justify-center gap-2">
            <Plus size={18} />
            Add Task
          </Button>
        </Link>

      </div>

      {/* Table */}
      <TaskTable tasks={tasks} />

    </div>
  );
}