import PageTitle from "@/components/common/PageTitle";
import TaskForm from "@/components/tasks/TaskForm";


export default function AddTaskPage() {
  return (
    <div className="space-y-8 p-8">
      <PageTitle
        title="Add Task"
        subtitle="Create a new task"
      />

      <TaskForm />
    </div>
  );
}