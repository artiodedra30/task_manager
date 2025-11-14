"use client";

import { FormInput } from "@/components/common";

interface ProjectFormProps {
  formData: {
    name: string;
    description: string;
  };
  onNameChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onDescriptionChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function ProjectForm({
  formData,
  onNameChange,
  onDescriptionChange,
}: ProjectFormProps) {
  return (
    <>
      <FormInput
        label="Project Name"
        name="name"
        value={formData.name}
        onChange={onNameChange}
        required
        autoFocus
        placeholder="Enter project name"
      />
      <FormInput
        label="Description"
        name="description"
        value={formData.description}
        onChange={onDescriptionChange}
        multiline
        rows={3}
        placeholder="Enter project description"
      />
    </>
  );
}

