// src/pages/HomePage.tsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import type {
  ITaskList,
  TCreateTaskList,
  TUpdateTaskList,
} from "../types/task.types";

import {
  getAllTaskLists,
  createTaskList,
  deleteTaskList,
  updateTaskList,
} from "../services/taskListService";

import Modal from "../components/Modal";
import ConfirmModal from "../components/ConfirmModal";
import CreateTaskListForm from "../components/CreateTaskListForm";
import UpdateTaskListForm from "../components/UpdateTaskListForm";
import ProgressBar from "../components/ProgressBar";

// --- Button Component (Updated for Dark Mode) ---
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "danger" | "secondary";
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = "secondary",
  ...props
}) => {
  const baseStyle =
    "px-4 py-2 rounded-lg font-semibold shadow-sm transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2";

  const variants = {
    primary:
      "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500 focus:ring-offset-neutral-900",
    danger:
      "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500 focus:ring-offset-neutral-900",

    secondary:
      "bg-neutral-700 text-neutral-200 border border-neutral-600 hover:bg-neutral-600 focus:ring-blue-500 focus:ring-offset-neutral-900",
  };

  return (
    <button className={`${baseStyle} ${variants[variant]}`} {...props}>
      {children}
    </button>
  );
};
// --- End Button Component ---

const HomePage: React.FC = () => {
  const [taskLists, setTaskLists] = useState<ITaskList[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingListId, setEditingListId] = useState<number | null>(null);

  const [listToConfirmDelete, setListToConfirmDelete] =
    useState<ITaskList | null>(null);

  const loadTaskLists = async () => {
    try {
      setIsLoading(true);
      const data = await getAllTaskLists();
      setTaskLists(data);
      setError(null);
    } catch (err) {
      setError("Failed to fetch task lists. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadTaskLists();
  }, []);

  const handleCreateTaskList = async (data: TCreateTaskList) => {
    try {
      const newList = await createTaskList(data);
      setTaskLists((prevLists) => [newList, ...prevLists]);
      setIsCreateModalOpen(false);
    } catch (err) {
      setError("Failed to create task list.");
    }
  };

  const handleDeleteTaskList = (list: ITaskList) => {
    setListToConfirmDelete(list);
  };
  const handleUpdateTaskList = async (id: number, data: TUpdateTaskList) => {
    try {
      const updatedList = await updateTaskList(id, data);
      setTaskLists((prevLists) =>
        prevLists.map((list) =>
          list.id === id ? { ...list, ...updatedList } : list
        )
      );
      setEditingListId(null); //
    } catch (err) {
      setError("Failed to update task list.");
    }
  };

  const executeDeleteList = async () => {
    if (!listToConfirmDelete) return;

    try {
      await deleteTaskList(listToConfirmDelete.id);
      setTaskLists((prevLists) =>
        prevLists.filter((list) => list.id !== listToConfirmDelete.id)
      );
    } catch (err) {
      setError("Failed to delete task list.");
    } finally {
      setListToConfirmDelete(null);
    }
  };

  // --- End Functions ---

  if (isLoading) {
    return <div className="p-8">Loading...</div>;
  }
  if (error) {
    return <div className="p-8 text-red-500">{error}</div>;
  }

  // Find the list we want to edit *before* we render
  const listToEdit = taskLists.find((list) => list.id === editingListId);

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-neutral-100">TaskFlow</h1>
        <Button variant="primary" onClick={() => setIsCreateModalOpen(true)}>
          Create New List
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {taskLists.length === 0 ? (
          <p className="text-neutral-400">No task lists found. Create one!</p>
        ) : (
          taskLists.map((list) => (
            <div
              key={list.id}
              className="bg-neutral-800 border border-neutral-700 rounded-lg shadow-lg p-6 flex flex-col h-full"
            >
              <div className="flex-grow">
                <Link to={`/task-list/${list.id}`}>
                  <h2 className="font-semibold text-xl text-neutral-100 hover:text-blue-400 transition-colors">
                    {list.title}
                  </h2>
                </Link>
                <p className="text-neutral-400 mt-2 mb-4">
                  {list.description || "No description"}
                </p>
              </div>
              <div className="flex-shrink-0">
                <ProgressBar progress={list.progress} />
                <div className="mt-4 flex space-x-2">
                  <Button
                    variant="secondary"
                    onClick={() => setEditingListId(list.id)}
                  >
                    Edit
                  </Button>
                  {/* UPDATED: Pass the whole 'list' object */}
                  <Button
                    variant="danger"
                    onClick={() => handleDeleteTaskList(list)}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
      >
        <CreateTaskListForm
          onSubmit={handleCreateTaskList}
          onCancel={() => setIsCreateModalOpen(false)}
        />
      </Modal>

      <Modal isOpen={!!listToEdit} onClose={() => setEditingListId(null)}>
        {listToEdit && (
          <UpdateTaskListForm
            taskList={listToEdit}
            onSubmit={handleUpdateTaskList}
            onCancel={() => setEditingListId(null)}
          />
        )}
      </Modal>

      {/* --- NEW CONFIRMATION MODAL --- */}
      <ConfirmModal
        isOpen={!!listToConfirmDelete}
        title="Delete Task List"
        message={`Are you sure you want to delete "${listToConfirmDelete?.title}"? This action cannot be undone.`}
        onConfirm={executeDeleteList}
        onCancel={() => setListToConfirmDelete(null)}
      />
    </div>
  );
};

export default HomePage;
