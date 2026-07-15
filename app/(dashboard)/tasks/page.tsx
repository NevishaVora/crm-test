import PageTitle from "@/components/common/PageTitle";
import TaskList from "@/components/tasks/TaskList";


export default function TasksPage() {
  return (
    <div className="space-y-8 p-8">
      <PageTitle
        title="Tasks"
        subtitle="Manage all tasks"
      />

      <TaskList />
    </div>
  );
}