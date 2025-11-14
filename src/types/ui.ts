import { ReactNode } from "react";

export interface FormContainerProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
  leftSideContent?: {
    title: string;
    subtitle: string;
    features?: string[] | { number: string; label: string }[];
  };
}

export interface FormSectionProps {
  title?: string;
  description?: string;
  children: ReactNode;
  showDivider?: boolean;
}

export interface FormDialogProps {
  open: boolean;
  title: string;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
  loading: boolean;
  error: string;
  submitButtonText: string;
  children: ReactNode;
  maxWidth?: "xs" | "sm" | "md" | "lg" | "xl";
}
