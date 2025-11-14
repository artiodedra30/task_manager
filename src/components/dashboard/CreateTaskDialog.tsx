"use client";

import { useState } from "react";
import { useAuthStore } from "@/store/authStore";
import { useTaskStore } from "@/store/taskStore";
import { TaskStatus } from "@/types/task";
import { FormDialog } from "@/components/common";
import TaskForm from "../common/TaskForm";

interface CreateTaskDialogProps {
  open: boolean;
  projectId: string | null;
  onClose: () => void;
  onSuccess: () => void;
}

export default function CreateTaskDialog({
  open,
  projectId,
  onClose,
  onSuccess,
}: CreateTaskDialogProps) {
  const user = useAuthStore((state) => state.user);
  const addTask = useTaskStore((state) => state.addTask);
  const [formData, setFormData] = useState({
    title: "",
    status: "Todo" as TaskStatus,
    dueDate: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleStatusChange = (status: TaskStatus) => {
    setFormData({ ...formData, status });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !projectId) return;

    setLoading(true);
    try {
      const response = await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          projectId,
          userId: user.uid,
          dueDate: formData.dueDate || undefined,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        addTask(data.task);
        setFormData({ title: "", status: "Todo", dueDate: "" });
        onSuccess();
      } else {
        setError(data.error || "Failed to create task");
      }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      setError("An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <FormDialog
      open={open}
      onClose={onClose}
      title="Create New Task"
      onSubmit={handleSubmit}
      loading={loading}
      error={error}
      submitButtonText="Create"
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

