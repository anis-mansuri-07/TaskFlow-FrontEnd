// src/components/TaskDetailView.tsx
import React from "react";
import type { ITask, TaskPriority, TaskStatus } from "../types/task.types";

// Helper function
const formatDisplayDate = (isoDate?: string): string | null => {
  if (!isoDate) return null;
  try {
    const date = new Date(isoDate);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  } catch (e) {
    return null;
  }
};

// ---  Helper for styling tags ---
const getPriorityClass = (priority: TaskPriority) => {
  switch (priority) {
    case "HIGH":
      return "bg-red-500 text-white";
    case "MEDIUM":
      return "bg-yellow-500 text-black";
    case "LOW":
      return "bg-green-500 text-white";
    default:
      return "bg-gray-500 text-white";
  }
};

const getStatusClass = (status: TaskStatus) => {
  switch (status) {
    case "OPEN":
      return "bg-blue-500 text-white";
    case "CLOSED":
      return "bg-neutral-600 text-neutral-300";
    default:
      return "bg-gray-500 text-white";
  }
};
// --- End Helpers ---

interface TaskDetailViewProps {
  task: ITask;
}

const TaskDetailView: React.FC<TaskDetailViewProps> = ({ task }) => {
  const displayDate = formatDisplayDate(task.dueTime);

  // --- Reusable Tag Component ---
  const Tag: React.FC<{ label: string; value: string; className: string }> = ({
    label,
    value,
    className,
  }) => (
    <div>
      <span className="block text-sm font-medium text-neutral-400 mb-1">
        {label}
      </span>
      <span
        className={`px-3 py-1 text-sm font-semibold rounded-full ${className}`}
      >
        {value}
      </span>
    </div>
  );

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-neutral-100">{task.title}</h2>

      <p className="text-neutral-300">
        {task.description || (
          <em className="text-neutral-500">No description provided.</em>
        )}
      </p>

      <hr className="border-neutral-700" />

      <div className="grid grid-cols-2 gap-4">
        <Tag
          label="Status"
          value={task.status}
          className={getStatusClass(task.status)}
        />
        <Tag
          label="Priority"
          value={task.priority}
          className={getPriorityClass(task.priority)}
        />
        <Tag
          label="Due Date"
          value={displayDate || "Not set"}
          className="bg-neutral-700 text-neutral-200"
        />
      </div>
    </div>
  );
};

export default TaskDetailView;
