"use client";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

import { FormButton, FormAlert } from "@/components/common";
import { FormDialogProps } from "@/types/ui";

export default function FormDialog({
  open,
  title,
  onClose,
  onSubmit,
  loading,
  error,
  submitButtonText,
  children,
  maxWidth = "sm",
}: FormDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth={maxWidth} fullWidth>
      <form onSubmit={onSubmit}>
        <DialogTitle sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", pr: 1 }}>
          {title}
          <IconButton
            aria-label="close"
            onClick={onClose}
            disabled={loading}
            sx={{
              color: (theme) => theme.palette.grey[500],
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          {error && <FormAlert severity="error" message={error} />}
          {children}
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <FormButton
            type="submit"
            loading={loading}
            showArrow={false}
            sx={{ minWidth: 120 }}
          >
            {submitButtonText}
          </FormButton>
        </DialogActions>
      </form>
    </Dialog>
  );
}

