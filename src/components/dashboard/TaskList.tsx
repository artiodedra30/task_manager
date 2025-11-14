"use client";

import { useState } from "react";
import {
  Box,
  Typography,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import { MoreVert, Edit, Delete, CalendarToday } from "@mui/icons-material";

import { ConfirmDialog } from "@/components/common";
import EditTaskDialog from "./EditTaskDialog";
import { useTaskStore  } from "@/store/taskStore";
import { Task, TaskStatus } from "@/types/task";

interface TaskListProps {
  projectId: string;
  onTasksRefresh: () => void;
}

const statusColors: Record<TaskStatus, { bg: string; color: string }> = {
  Todo: { bg: "#FEF3C7", color: "#92400E" },
  "In Progress": { bg: "#DBEAFE", color: "#1E3A8A" },
  Done: { bg: "#D1FAE5", color: "#065F46" },
};

export default function TaskList({ projectId, onTasksRefresh }: TaskListProps) {
  const getTasksByProject = useTaskStore((state) => state.getTasksByProject);
  const deleteTask = useTaskStore((state) => state.deleteTask);
  const tasks = getTasksByProject(projectId);
  
  const [anchorEl, setAnchorEl] = useState<{ [key: string]: HTMLElement | null }>({});
  const [editDialog, setEditDialog] = useState<{ open: boolean; task: Task | null }>({
    open: false,
    task: null,
  });
  const [confirmDelete, setConfirmDelete] = useState<{
    open: boolean;
    taskId: string | null;
  }>({
    open: false,
    taskId: null,
  });

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, taskId: string) => {
    setAnchorEl({ ...anchorEl, [taskId]: event.currentTarget });
  };

  const handleMenuClose = (taskId: string) => {
    setAnchorEl({ ...anchorEl, [taskId]: null });
  };

  const handleEdit = (task: Task) => {
    setEditDialog({ open: true, task });
    handleMenuClose(task.id);
  };

  const handleDeleteClick = (taskId: string) => {
    setConfirmDelete({ open: true, taskId });
    handleMenuClose(taskId);
  };

  const handleDeleteConfirm = async () => {
    const taskId = confirmDelete.taskId;
    if (!taskId) return;

    try {
      const response = await fetch(`/api/tasks/${taskId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        deleteTask(taskId);
      }
    } catch (error) {
      console.error("Error deleting task:", error);
    }
    setConfirmDelete({ open: false, taskId: null });
  };

  const handleDeleteCancel = () => {
    setConfirmDelete({ open: false, taskId: null });
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  if (tasks.length === 0) {
    return (
      <Box
        sx={{
          textAlign: "center",
          py: 4,
          backgroundColor: "#F8FAFC",
          borderRadius: 2,
          border: "1px dashed #CBD5E1",
        }}
      >
        <Typography variant="body2" sx={{ color: "#94A3B8" }}>
          No tasks yet. Click the + button to add a task.
        </Typography>
      </Box>
    );
  }

  return (
    <>
      <List sx={{ p: 0 }}>
        {tasks.map((task) => (
          <ListItem
            key={task.id}
            sx={{
              backgroundColor: "#F8FAFC",
              borderRadius: 1,
              mb: 1,
              border: "1px solid #E2E8F0",
              "&:hover": {
                backgroundColor: "#F1F5F9",
              },
            }}
            secondaryAction={
              <IconButton
                edge="end"
                size="small"
                onClick={(e) => handleMenuOpen(e, task.id)}
              >
                <MoreVert />
              </IconButton>
            }
          >
            <ListItemText
              primary={
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}>
                  <Typography variant="body1" sx={{ fontWeight: 500, color: "#0A1929" }}>
                    {task.title}
                  </Typography>
                  <Chip
                    label={task.status}
                    size="small"
                    sx={{
                      backgroundColor: statusColors[task.status].bg,
                      color: statusColors[task.status].color,
                      fontWeight: 600,
                      fontSize: "0.75rem",
                    }}
                  />
                </Box>
              }
              secondary={
                task.dueDate && (
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mt: 0.5 }}>
                    <CalendarToday sx={{ fontSize: 14, color: "#64748B" }} />
                    <Typography variant="caption" sx={{ color: "#64748B" }}>
                      Due: {formatDate(task.dueDate)}
                    </Typography>
                  </Box>
                )
              }
            />
            <Menu
              anchorEl={anchorEl[task.id]}
              open={Boolean(anchorEl[task.id])}
              onClose={() => handleMenuClose(task.id)}
            >
              <MenuItem onClick={() => handleEdit(task)}>
                <Edit fontSize="small" sx={{ mr: 1 }} />
                Edit
              </MenuItem>
              <MenuItem onClick={() => handleDeleteClick(task.id)}>
                <Delete fontSize="small" sx={{ mr: 1 }} />
                Delete
              </MenuItem>
            </Menu>
          </ListItem>
        ))}
      </List>

      {/* Edit Task Dialog */}
      <EditTaskDialog
        open={editDialog.open}
        task={editDialog.task}
        onClose={() => setEditDialog({ open: false, task: null })}
        onSuccess={() => {
          onTasksRefresh();
          setEditDialog({ open: false, task: null });
        }}
      />

      {/* Confirm Delete Dialog */}
      <ConfirmDialog
        open={confirmDelete.open}
        title="Delete Task"
        message="Are you sure you want to delete this task? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        severity="error"
        onConfirm={handleDeleteConfirm}
        onCancel={handleDeleteCancel}
      />
    </>
  );
}

