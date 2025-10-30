// src/components/UpdateTaskForm.tsx
import React, { useState } from "react";
import type {
  ITask,
  TUpdateTask,
  TaskPriority,
  TaskStatus,
} from "../types/task.types";

const FormInput: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (
  props
) => (
  <input
    {...props}
    className="w-full px-3 py-2 bg-neutral-700 border border-neutral-600 text-neutral-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
  />
);

const FormSelect: React.FC<React.SelectHTMLAttributes<HTMLSelectElement>> = ({
  children,
  ...props
}) => (
  <select
    {...props}
    className="w-full px-3 py-2 bg-neutral-700 border border-neutral-600 text-neutral-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
  >
    {children}
  </select>
);

const FormLabel: React.FC<React.LabelHTMLAttributes<HTMLLabelElement>> = ({
  children,
  ...props
}) => (
  <label {...props} className="block text-sm font-medium text-neutral-300 mb-1">
    {children}
  </label>
);

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
}
const Button: React.FC<ButtonProps> = ({
  children,
  variant = "secondary",
  ...props
}) => {
  const baseStyle =
    "px-4 py-2 rounded-lg font-semibold shadow-sm transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-neutral-800";
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500",
    secondary:
      "bg-neutral-600 text-neutral-200 border border-neutral-500 hover:bg-neutral-500 focus:ring-blue-500",
  };
  return (
    <button className={`${baseStyle} ${variants[variant]}`} {...props}>
      {children}
    </button>
  );
};
// --- End Reusable Components ---

const priorityOptions: TaskPriority[] = ["LOW", "MEDIUM", "HIGH"];
const statusOptions: TaskStatus[] = ["OPEN", "CLOSED"];

// Helper to format date "YYYY-MM-DDTHH:MM:SS" to "YYYY-MM-DD"
const formatDateForInput = (isoDate?: string): string => {
  if (!isoDate) return "";
  return isoDate.slice(0, 10); // Slices to "YYYY-MM-DD"
};

interface UpdateTaskFormProps {
  task: ITask;
  onSubmit: (taskId: number, data: TUpdateTask) => void;
  onCancel: () => void;
}

const UpdateTaskForm: React.FC<UpdateTaskFormProps> = ({
  task,
  onSubmit,
  onCancel,
}) => {
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || "");
  const [dueTime, setDueTime] = useState(formatDateForInput(task.dueTime));
  const [priority, setPriority] = useState<TaskPriority>(task.priority);
  const [status, setStatus] = useState<TaskStatus>(task.status);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Title is mandatory");
      return;
    }

    const updatedData: TUpdateTask = {
      title,
      description: description || undefined,
      dueTime: dueTime ? `${dueTime}T00:00:00` : undefined,
      priority,
      status,
    };

    onSubmit(task.id, updatedData);
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
    if (error) {
      setError(null);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h3 className="text-xl font-semibold text-neutral-100 mb-4">Edit Task</h3>

      <div>
        <FormLabel htmlFor="update-task-title">Title *</FormLabel>
        <FormInput
          id="update-task-title"
          type="text"
          value={title}
          onChange={handleTitleChange}
          className={`w-full px-3 py-2 bg-neutral-700 border ${
            error ? "border-red-500" : "border-neutral-600"
          } text-neutral-100 rounded-lg focus:outline-none focus:ring-2 ${
            error ? "ring-red-500" : "focus:ring-blue-500"
          }`}
        />

        {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
      </div>

      <div>
        <FormLabel htmlFor="update-task-desc">Description</FormLabel>
        <FormInput
          id="update-task-desc"
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <FormLabel htmlFor="update-task-date">Due Date</FormLabel>
          <FormInput
            id="update-task-date"
            type="date"
            value={dueTime}
            onChange={(e) => setDueTime(e.target.value)}
          />
        </div>
        <div>
          <FormLabel htmlFor="update-task-priority">Priority</FormLabel>
          <FormSelect
            id="update-task-priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value as TaskPriority)}
          >
            {priorityOptions.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </FormSelect>
        </div>
      </div>

      <div>
        <FormLabel htmlFor="update-task-status">Status</FormLabel>
        <FormSelect
          id="update-task-status"
          value={status}
          onChange={(e) => setStatus(e.target.value as TaskStatus)}
        >
          {statusOptions.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </FormSelect>
      </div>

      <div className="flex justify-end space-x-3 pt-2">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="primary">
          Save Changes
        </Button>
      </div>
    </form>
  );
};

export default UpdateTaskForm;
