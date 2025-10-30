// src/components/CreateTaskListForm.tsx
import React, { useState } from "react";
import type { TCreateTaskList } from "../types/task.types";

// --- Reusable Dark Mode Form Input ---

const FormInput: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (
  props
) => (
  <input
    {...props}
    className="w-full px-3 py-2 bg-neutral-700 border border-neutral-600 text-neutral-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
  />
);

const FormLabel: React.FC<React.LabelHTMLAttributes<HTMLLabelElement>> = ({
  children,
  ...props
}) => (
  <label {...props} className="block text-sm font-medium text-neutral-300 mb-1">
    {children}
  </label>
);

// --- Reusable Button (from HomePage) ---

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

interface CreateTaskListFormProps {
  onSubmit: (data: TCreateTaskList) => void;
  onCancel: () => void;
}

const CreateTaskListForm: React.FC<CreateTaskListFormProps> = ({
  onSubmit,
  onCancel,
}) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Title is mandatory");
      return;
    }

    onSubmit({ title, description });

    setTitle("");
    setDescription("");
    setError(null);
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
    if (error) {
      setError(null);
    }
  };
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h3 className="text-xl font-semibold text-neutral-100 mb-4">
        Create New Task List
      </h3>

      <div>
        <FormLabel htmlFor="title">Title *</FormLabel>
        <FormInput
          id="title"
          type="text"
          value={title}
          onChange={handleTitleChange}
          placeholder="e.g., Project Phoenix"
          className={`w-full px-3 py-2 bg-neutral-700 border ${
            error ? "border-red-500" : "border-neutral-600"
          } text-neutral-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500`}
        />
        {}
        {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
      </div>

      <div>
        <FormLabel htmlFor="description">Description (Optional)</FormLabel>
        <FormInput
          id="description"
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="e.g., All tasks for the new website"
        />
      </div>

      <div className="flex justify-end space-x-3 pt-2">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="primary">
          Create
        </Button>
      </div>
    </form>
  );
};

export default CreateTaskListForm;
