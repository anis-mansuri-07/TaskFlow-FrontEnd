// src/components/TaskItem.tsx
import React from "react";
import type { ITask } from "../types/task.types";

interface TaskItemProps {
  task: ITask;
  onToggleStatus: (task: ITask) => void;
  onDelete: (taskId: number) => void;
  onEdit: (taskId: number) => void;
  onViewDetails: (taskId: number) => void;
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
  const handleCheckboxChange = () => {
    onToggleStatus(task);
  };

  const handleDeleteClick = () => {
    if (window.confirm(`Delete task: "${task.title}"?`)) {
      onDelete(task.id);
    }
  };

  const handleEditClick = () => {
    onEdit(task.id);
  };

  const handleViewDetails = () => {
    onViewDetails(task.id);
  };

  const taskTitleStyle: React.CSSProperties = {
    textDecoration: task.status === "CLOSED" ? "line-through" : "none",
    color: task.status === "CLOSED" ? "#888" : "#333",
    opacity: task.status === "CLOSED" ? 0.6 : 1.0,
    transition: "all 0.2s ease-out",
    cursor: "pointer",
    fontWeight: 500,
  };

  const tagStyle: React.CSSProperties = {
    marginLeft: "10px",
    fontSize: "0.8rem",
    backgroundColor: "#f0f0f0",
    padding: "2px 5px",
    borderRadius: "4px",
    whiteSpace: "nowrap",
  };

  const displayDate = formatDisplayDate(task.dueTime);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "8px",
        borderBottom: "1px solid #eee",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          flexShrink: 1,
          minWidth: 0,
          marginRight: "10px",
        }}
      >
        <input
          type="checkbox"
          checked={task.status === "CLOSED"}
          onChange={handleCheckboxChange}
          style={{ marginRight: "10px" }}
        />

        <span style={taskTitleStyle} onClick={handleViewDetails}>
          {task.title}
        </span>

        <span style={tagStyle}>{task.priority}</span>

        {displayDate && (
          <span style={{ ...tagStyle, backgroundColor: "#e0f7fa" }}>
            {displayDate}
          </span>
        )}
      </div>

      <div style={{ flexShrink: 0 }}>
        <button onClick={handleEditClick} style={{ marginRight: "5px" }}>
          Update
        </button>
        <button onClick={handleDeleteClick}>Delete</button>
      </div>
    </div>
  );
};

export default TaskItem;
