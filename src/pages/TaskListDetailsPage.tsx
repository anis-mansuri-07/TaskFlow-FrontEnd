// src/pages/TaskListDetailsPage.tsx
import React, { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import type {
  ITask,
  ITaskList,
  TCreateTask,
  TUpdateTask,
} from "../types/task.types";
import {
  getTaskListById,
  deleteTaskList as deleteTaskListAPI,
} from "../services/taskListService";
import {
  createTask,
  updateTask as updateTaskAPI,
  deleteTask as deleteTaskAPI,
} from "../services/taskService";

// Import all our styled components
import Modal from "../components/Modal";
import ConfirmModal from "../components/ConfirmModal";
import TaskDetailView from "../components/TaskDetailView";
import ProgressBar from "../components/ProgressBar";
import CreateTaskForm from "../components/CreateTaskForm";
import UpdateTaskForm from "../components/UpdateTaskForm";

// --- Reusable Button (Copied from HomePage) ---
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "danger" | "secondary" | "ghost";
}
const Button: React.FC<ButtonProps> = ({
  children,
  variant = "secondary",
  ...props
}) => {
  const baseStyle =
    "px-4 py-2 rounded-lg font-semibold shadow-sm transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-neutral-900";
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500",
    danger: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500",
    secondary:
      "bg-neutral-700 text-neutral-200 border border-neutral-600 hover:bg-neutral-600 focus:ring-blue-500",
    ghost:
      "text-neutral-400 hover:bg-neutral-700 hover:text-neutral-200 focus:ring-blue-500",
  };
  return (
    <button className={`${baseStyle} ${variants[variant]}`} {...props}>
      {children}
    </button>
  );
};

// --- Styled TaskItem Component ---
interface TaskItemProps {
  task: ITask;
  onToggleStatus: (task: ITask) => void;
  onDelete: (task: ITask) => void;
  onEdit: (task: ITask) => void;
  onViewDetails: (task: ITask) => void;
}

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

const TaskItem: React.FC<TaskItemProps> = ({
  task,
  onToggleStatus,
  onDelete,
  onEdit,
  onViewDetails,
}) => {
  const displayDate = formatDisplayDate(task.dueTime);
  const isClosed = task.status === "CLOSED";

  return (
    <div className="flex items-center justify-between p-4 border-b border-neutral-700 hover:bg-neutral-800 transition-colors">
      <div className="flex items-center min-w-0 mr-4">
        <input
          type="checkbox"
          checked={isClosed}
          onChange={() => onToggleStatus(task)}
          className="h-5 w-5 rounded bg-neutral-700 border-neutral-600 text-blue-600 focus:ring-blue-500 focus:ring-offset-neutral-800 cursor-pointer"
        />

        <span
          onClick={() => onViewDetails(task)}
          className={`ml-3 font-medium cursor-pointer truncate ${
            isClosed
              ? "text-neutral-500 line-through"
              : "text-neutral-100 hover:text-blue-400"
          }`}
        >
          {task.title}
        </span>

        <span
          className={`ml-3 px-2 py-0.5 text-xs font-semibold rounded-full ${
            task.priority === "HIGH"
              ? "bg-red-500/20 text-red-300"
              : task.priority === "MEDIUM"
              ? "bg-yellow-500/20 text-yellow-300"
              : "bg-green-500/20 text-green-300"
          }`}
        >
          {task.priority}
        </span>

        {displayDate && (
          <span className="ml-3 hidden md:block px-2 py-0.5 text-xs font-semibold rounded-full bg-neutral-700 text-neutral-400">
            {displayDate}
          </span>
        )}
      </div>

      <div className="flex-shrink-0 flex items-center space-x-1">
        <Button variant="ghost" onClick={() => onEdit(task)}>
          Edit
        </Button>
        <Button variant="ghost" onClick={() => onDelete(task)}>
          Delete
        </Button>
      </div>
    </div>
  );
};

// --- The Main Page Component ---
const TaskListDetailsPage: React.FC = () => {
  const [taskList, setTaskList] = useState<ITaskList | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Modal States
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState<ITask | null>(null);
  const [taskToView, setTaskToView] = useState<ITask | null>(null);

  const [taskToConfirmDelete, setTaskToConfirmDelete] = useState<ITask | null>(
    null
  );
  const [isListDeleteModalOpen, setIsListDeleteModalOpen] = useState(false);

  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const listId = Number(id);

  // --- Data Fetching ---
  const loadTaskList = useCallback(async () => {
    if (isNaN(listId)) {
      setError("Invalid Task List ID");
      setIsLoading(false);
      return;
    }
    try {
      setIsLoading(true);
      const data = await getTaskListById(listId);
      setTaskList(data);
    } catch (err) {
      setError("Failed to fetch task list.");
    } finally {
      setIsLoading(false);
    }
  }, [listId]);

  useEffect(() => {
    loadTaskList();
  }, [loadTaskList]);

  // --- Helper Functions ---
  const recalculateProgress = (tasks: ITask[]): number => {
    if (tasks.length === 0) return 0;
    const completedTasks = tasks.filter((t) => t.status === "CLOSED").length;
    return (completedTasks / tasks.length) * 100;
  };

  // --- Event Handlers ---

  // Create Task
  const handleCreateTask = async (data: TCreateTask) => {
    try {
      const newTask = await createTask(listId, data);
      setTaskList((prev) => {
        if (!prev) return null;
        const newTasks = [newTask, ...prev.tasks];
        const newProgress = recalculateProgress(newTasks);
        return {
          ...prev,
          tasks: newTasks,
          progress: newProgress,
          count: newTasks.length,
        };
      });
      setIsCreateModalOpen(false); // Close modal
    } catch (err) {
      setError("Failed to create task.");
    }
  };

  // Update Task
  const handleUpdateTaskSubmit = async (taskId: number, data: TUpdateTask) => {
    try {
      const updatedTask = await updateTaskAPI(listId, taskId, data);
      setTaskList((prev) => {
        if (!prev) return null;
        const newTasks = prev.tasks.map((t) =>
          t.id === updatedTask.id ? updatedTask : t
        );
        const newProgress = recalculateProgress(newTasks);
        return { ...prev, tasks: newTasks, progress: newProgress };
      });
      setTaskToEdit(null);
    } catch (err) {
      setError("Failed to update task.");
    }
  };

  // Toggle Task Status
  const handleToggleTaskStatus = async (task: ITask) => {
    const newStatus = task.status === "OPEN" ? "CLOSED" : "OPEN";
    const updateData: TUpdateTask = {
      title: task.title,
      description: task.description,
      dueTime: task.dueTime,
      priority: task.priority,
      status: newStatus,
    };

    try {
      const updatedTask = await updateTaskAPI(listId, task.id, updateData);
      setTaskList((prevList) => {
        if (!prevList) return null;
        const newTasks = prevList.tasks.map((t) =>
          t.id === updatedTask.id ? updatedTask : t
        );
        const newProgress = recalculateProgress(newTasks);
        return { ...prevList, tasks: newTasks, progress: newProgress };
      });
    } catch (err) {
      setError("Failed to update task status.");
    }
  };

  // --- UPDATED: Delete Task handler (opens modal) ---
  const handleDeleteTask = (task: ITask) => {
    setTaskToConfirmDelete(task);
  };

  const executeDeleteTask = async () => {
    if (!taskToConfirmDelete) return;
    try {
      await deleteTaskAPI(listId, taskToConfirmDelete.id);
      setTaskList((prev) => {
        if (!prev) return null;
        const newTasks = prev.tasks.filter(
          (t) => t.id !== taskToConfirmDelete.id
        );
        const newProgress = recalculateProgress(newTasks);
        return {
          ...prev,
          tasks: newTasks,
          progress: newProgress,
          count: newTasks.length,
        };
      });
    } catch (err) {
      setError("Failed to delete task.");
    } finally {
      setTaskToConfirmDelete(null);
    }
  };

  const handleDeleteList = async () => {
    setIsListDeleteModalOpen(true);
  };

  const executeDeleteList = async () => {
    try {
      await deleteTaskListAPI(listId);
      navigate("/");
    } catch (err) {
      setError("Failed to delete task list.");
    } finally {
      setIsListDeleteModalOpen(false);
    }
  };

  // --- Rendering ---
  if (isLoading) return <div className="p-8">Loading...</div>;
  if (error) return <div className="p-8 text-red-500">{error}</div>;
  if (!taskList) return <div className="p-8">Task list not found.</div>;

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8">
      <div className="mb-6">
        <Link
          to="/"
          className="text-sm text-blue-400 hover:underline mb-2 block"
        >
          &larr; Back to all lists
        </Link>
        <h2 className="text-3xl font-bold text-neutral-100">
          {taskList.title}
        </h2>
        <p className="text-neutral-400 mt-1">
          {taskList.description || "No description"}
        </p>
      </div>

      <div className="mb-6">
        <ProgressBar progress={taskList.progress} />
      </div>

      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-semibold text-neutral-200">Tasks</h3>
        <Button variant="primary" onClick={() => setIsCreateModalOpen(true)}>
          Add New Task
        </Button>
      </div>

      <div className="bg-neutral-800 border border-neutral-700 rounded-lg shadow-lg">
        {taskList.tasks.length === 0 ? (
          <p className="text-neutral-400 p-6">
            No tasks in this list. Add one!
          </p>
        ) : (
          taskList.tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggleStatus={handleToggleTaskStatus}
              onDelete={handleDeleteTask} // <-- UPDATED
              onEdit={setTaskToEdit}
              onViewDetails={setTaskToView}
            />
          ))
        )}
      </div>

      <div className="mt-8 text-center">
        <Button variant="danger" onClick={handleDeleteList}>
          Delete Task List
        </Button>
      </div>

      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
      >
        <CreateTaskForm
          onSubmit={handleCreateTask}
          onCancel={() => setIsCreateModalOpen(false)}
        />
      </Modal>

      <Modal isOpen={!!taskToView} onClose={() => setTaskToView(null)}>
        {taskToView && <TaskDetailView task={taskToView} />}
      </Modal>

      <Modal isOpen={!!taskToEdit} onClose={() => setTaskToEdit(null)}>
        {taskToEdit && (
          <UpdateTaskForm
            task={taskToEdit}
            onSubmit={handleUpdateTaskSubmit}
            onCancel={() => setTaskToEdit(null)}
          />
        )}
      </Modal>

      <ConfirmModal
        isOpen={!!taskToConfirmDelete}
        title="Delete Task"
        message={`Are you sure you want to delete "${taskToConfirmDelete?.title}"?`}
        onConfirm={executeDeleteTask}
        onCancel={() => setTaskToConfirmDelete(null)}
      />

      <ConfirmModal
        isOpen={isListDeleteModalOpen}
        title="Delete Task List"
        message={`Are you sure you want to delete "${taskList.title}"? This will delete all tasks within it.`}
        onConfirm={executeDeleteList}
        onCancel={() => setIsListDeleteModalOpen(false)}
      />
    </div>
  );
};

export default TaskListDetailsPage;
