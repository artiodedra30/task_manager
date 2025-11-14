"use client";

import { useState, useEffect } from "react";
import { useTaskStore } from "@/store/taskStore";
import { Task, TaskStatus } from "@/types/task";
import { FormDialog } from "@/components/common";
import TaskForm from "../common/TaskForm";

interface EditTaskDialogProps {
  open: boolean;
  task: Task | null;
  onClose: () => void;
  onSuccess: () => void;
}

export default function EditTaskDialog({
  open,
  task,
  onClose,
  onSuccess,
}: EditTaskDialogProps) {
  const updateTask = useTaskStore((state) => state.updateTask);
  const [formData, setFormData] = useState({
    title: "",
    status: "Todo" as TaskStatus,
    dueDate: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title,
        status: task.status,
        dueDate: task.dueDate || "",
      });
    }
  }, [task]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleStatusChange = (status: TaskStatus) => {
    setFormData({ ...formData, status });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!task) return;

    setLoading(true);
    try {
      const response = await fetch(`/api/tasks/${task.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          dueDate: formData.dueDate || undefined,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        updateTask(task.id, formData);
        onSuccess();
      } else {
        setError(data.error || "Failed to update task");
      }
    } catch {
      setError("An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <FormDialog
      open={open}
      onClose={onClose}
      title="Edit Task"
      onSubmit={handleSubmit}
      loading={loading}
      error={error}
      submitButtonText="Update"
    >
      <TaskForm
        formData={formData}
        onTitleChange={handleChange}
        onStatusChange={handleStatusChange}
        onDueDateChange={handleChange}
      />
    </FormDialog>
  );
}

