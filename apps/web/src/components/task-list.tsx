interface TaskItem {
  id: string;
  title: string;
  dueDate: string;
  isCompleted?: boolean;
}

interface TaskListProps {
  tasks: TaskItem[];
}

export function TaskList({ tasks }: TaskListProps) {
  return (
    <div className="bento-card p-component-padding bg-surface-container-lowest rounded-[16px] border border-outline-variant shadow-sm h-full">
      <h3 className="font-bold text-body-lg mb-4 flex items-center gap-2">
        <span className="material-symbols-outlined text-primary">task_alt</span>
        Upcoming Tasks
      </h3>
      <div className="space-y-4">
        {tasks.map((task) => (
          <label
            key={task.id}
            className="flex items-center gap-3 p-3 bg-surface rounded-xl hover:bg-surface-container-low transition-colors cursor-pointer border border-outline-variant/30"
          >
            <input
              type="checkbox"
              className="w-5 h-5 rounded border-outline text-primary focus:ring-primary"
              defaultChecked={task.isCompleted}
            />
            <div className="flex-1">
              <p className="text-label-md font-semibold">{task.title}</p>
              <p className="text-caption text-secondary">{task.dueDate}</p>
            </div>
          </label>
        ))}
      </div>
    </div>
  );
}
