"use client";

import {
  Select,
  MenuItem,
  FormControl,
  Box,
  Typography,
} from "@mui/material";
import { TaskStatus } from "@/types/task";
import { FormInput } from "@/components/common";

interface TaskFormProps {
  formData: {
    title: string;
    status: TaskStatus;
    dueDate: string;
  };
  onTitleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onStatusChange: (status: TaskStatus) => void;
  onDueDateChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function TaskForm({
  formData,
  onTitleChange,
  onStatusChange,
  onDueDateChange,
}: TaskFormProps) {
  return (
    <>
      <FormInput
        label="Task Title"
        name="title"
        value={formData.title}
        onChange={onTitleChange}
        required
        autoFocus
        placeholder="Enter task title"
      />

      <Box sx={{ mb: 3 }}>
        <Typography
          variant="body2"
          sx={{ color: "#0A1929", fontWeight: 600, mb: 1 }}
        >
          Status
        </Typography>
        <FormControl fullWidth>
          <Select
            value={formData.status}
            onChange={(e) => onStatusChange(e.target.value as TaskStatus)}
            sx={{
              backgroundColor: "#F8FAFC",
              borderRadius: 2,
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "#E2E8F0",
              },
            }}
          >
            <MenuItem value="Todo">Todo</MenuItem>
            <MenuItem value="In Progress">In Progress</MenuItem>
            <MenuItem value="Done">Done</MenuItem>
          </Select>
        </FormControl>
      </Box>

      <FormInput
        label="Due Date (Optional)"
        name="dueDate"
        type="date"
        value={formData.dueDate}
        onChange={onDueDateChange}
        InputLabelProps={{ shrink: true }}
      />
    </>
  );
}

