"use client";

import { useState, useEffect } from "react";
import { useProjectStore } from "@/store/projectStore";
import { Project } from "@/types/project";
import { FormDialog } from "@/components/common";
import ProjectForm from "../common/ProjectForm";

interface EditProjectDialogProps {
  open: boolean;
  project: Project | null;
  onClose: () => void;
  onSuccess: () => void;
}

export default function EditProjectDialog({
  open,
  project,
  onClose,
  onSuccess,
}: EditProjectDialogProps) {
  const updateProject = useProjectStore((state) => state.updateProject);
  const [formData, setFormData] = useState({ name: "", description: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (project) {
      setFormData({ name: project.name, description: project.description });
    }
  }, [project]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!project) return;

    setLoading(true);
    try {
      const response = await fetch(`/api/projects/${project.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        updateProject(project.id, formData);
        onSuccess();
      } else {
        setError(data.error || "Failed to update project");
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
      title="Edit Project"
      onSubmit={handleSubmit}
      loading={loading}
      error={error}
      submitButtonText="Update"
    >
      <ProjectForm
        formData={formData}
        onNameChange={handleChange}
        onDescriptionChange={handleChange}
      />
    </FormDialog>
  );
}


