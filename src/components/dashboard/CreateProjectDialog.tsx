"use client";

import { useState } from "react";

import { useAuthStore } from "@/store/authStore";
import { useProjectStore } from "@/store/projectStore";
import { FormDialog } from "@/components/common";
import ProjectForm from "../common/ProjectForm";

interface CreateProjectDialogProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function CreateProjectDialog({
  open,
  onClose,
  onSuccess,
}: CreateProjectDialogProps) {
  const user = useAuthStore((state) => state.user);
  const addProject = useProjectStore((state) => state.addProject);
  const [formData, setFormData] = useState({ name: "", description: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setLoading(true);
    try {
      const response = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, userId: user.uid }),
      });

      const data = await response.json();

      if (response.ok) {
        addProject(data.project);
        setFormData({ name: "", description: "" });
        onSuccess();
      } else {
        setError(data.error || "Failed to create project");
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
      title="Create New Project"
      onSubmit={handleSubmit}
      loading={loading}
      error={error}
      submitButtonText="Create"
    >
      <ProjectForm
        formData={formData}
        onNameChange={handleChange}
        onDescriptionChange={handleChange}
      />
    </FormDialog>
  );
}

