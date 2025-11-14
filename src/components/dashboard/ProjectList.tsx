"use client";

import { useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  IconButton,
  Menu,
  MenuItem,
  Chip,
  Collapse,
} from "@mui/material";
import {
  MoreVert,
  Edit,
  Delete,
  ExpandMore,
  ExpandLess,
  Add,
} from "@mui/icons-material";

import { useProjectStore } from "@/store/projectStore";
import { useTaskStore } from "@/store/taskStore";
import { ConfirmDialog } from "@/components/common";
import TaskList from "./TaskList";
import EditProjectDialog from "./EditProjectDialog";
import CreateTaskDialog from "./CreateTaskDialog";
import { Project } from "@/types/project";

interface ProjectListProps {
  onRefresh: () => void;
  onTasksRefresh: () => void;
}

export default function ProjectList({ onRefresh, onTasksRefresh }: ProjectListProps) {
  const projects = useProjectStore((state) => state.projects);
  const deleteProject = useProjectStore((state) => state.deleteProject);
  const getTasksByProject = useTaskStore((state) => state.getTasksByProject);
  const deleteTasksByProject = useTaskStore((state) => state.deleteTasksByProject);
  
  const [anchorEl, setAnchorEl] = useState<{ [key: string]: HTMLElement | null }>({});
  const [editDialog, setEditDialog] = useState<{ open: boolean; project: Project | null }>({
    open: false,
    project: null,
  });
  const [expanded, setExpanded] = useState<{ [key: string]: boolean }>({});
  const [createTaskDialog, setCreateTaskDialog] = useState<{
    open: boolean;
    projectId: string | null;
  }>({
    open: false,
    projectId: null,
  });
  const [confirmDelete, setConfirmDelete] = useState<{
    open: boolean;
    projectId: string | null;
  }>({
    open: false,
    projectId: null,
  });

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, projectId: string) => {
    setAnchorEl({ ...anchorEl, [projectId]: event.currentTarget });
  };

  const handleMenuClose = (projectId: string) => {
    setAnchorEl({ ...anchorEl, [projectId]: null });
  };

  const handleEdit = (project: Project) => {
    setEditDialog({ open: true, project });
    handleMenuClose(project.id);
  };

  const handleDeleteClick = (projectId: string) => {
    setConfirmDelete({ open: true, projectId });
    handleMenuClose(projectId);
  };

  const handleDeleteConfirm = async () => {
    const projectId = confirmDelete.projectId;
    if (!projectId) return;

    try {
      const response = await fetch(`/api/projects/${projectId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        deleteProject(projectId);
        deleteTasksByProject(projectId);
      }
    } catch (error) {
      console.error("Error deleting project:", error);
    }
    setConfirmDelete({ open: false, projectId: null });
  };

  const handleDeleteCancel = () => {
    setConfirmDelete({ open: false, projectId: null });
  };

  const handleExpandToggle = (projectId: string) => {
    setExpanded({ ...expanded, [projectId]: !expanded[projectId] });
  };

  const handleCreateTask = (projectId: string) => {
    setCreateTaskDialog({ open: true, projectId });
  };

  if (projects.length === 0) {
    return (
      <Box
        sx={{
          textAlign: "center",
          py: 8,
          backgroundColor: "white",
          borderRadius: 2,
          border: "1px solid #E2E8F0",
        }}
      >
        <Typography variant="h6" sx={{ color: "#64748B", mb: 2 }}>
          No projects yet
        </Typography>
        <Typography variant="body2" sx={{ color: "#94A3B8" }}>
          Create your first project to get started!
        </Typography>
      </Box>
    );
  }

  return (
    <>
      <Box>
        <Typography variant="h5" sx={{ fontWeight: 700, color: "#0A1929", mb: 3 }}>
          Your Projects
        </Typography>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {projects.map((project) => {
            const projectTasks = getTasksByProject(project.id);
            const isExpanded = expanded[project.id];

            return (
              <Card
                key={project.id}
                sx={{
                  boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
                  border: "1px solid #E2E8F0",
                  "&:hover": {
                    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                  },
                }}
              >
                <CardContent>
                  <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
                    <Box sx={{ flex: 1 }}>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 1 }}>
                        <Typography variant="h6" sx={{ fontWeight: 600, color: "#0A1929" }}>
                          {project.name}
                        </Typography>
                        <Chip
                          label={`${projectTasks.length} tasks`}
                          size="small"
                          sx={{
                            backgroundColor: "#DBEAFE",
                            color: "#1E3A8A",
                            fontWeight: 600,
                          }}
                        />
                      </Box>
                      <Typography variant="body2" sx={{ color: "#64748B" }}>
                        {project.description || "No description"}
                      </Typography>
                    </Box>
                    <Box>
                      <IconButton
                        onClick={(e) => handleMenuOpen(e, project.id)}
                        size="small"
                      >
                        <MoreVert />
                      </IconButton>
                      <Menu
                        anchorEl={anchorEl[project.id]}
                        open={Boolean(anchorEl[project.id])}
                        onClose={() => handleMenuClose(project.id)}
                      >
                        <MenuItem onClick={() => handleEdit(project)}>
                          <Edit fontSize="small" sx={{ mr: 1 }} />
                          Edit
                        </MenuItem>
                        <MenuItem onClick={() => handleDeleteClick(project.id)}>
                          <Delete fontSize="small" sx={{ mr: 1 }} />
                          Delete
                        </MenuItem>
                      </Menu>
                    </Box>
                  </Box>

                  <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
                    <IconButton
                      size="small"
                      onClick={() => handleExpandToggle(project.id)}
                      sx={{
                        backgroundColor: "#F8FAFC",
                        "&:hover": { backgroundColor: "#E2E8F0" },
                      }}
                    >
                      {isExpanded ? <ExpandLess /> : <ExpandMore />}
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => handleCreateTask(project.id)}
                      sx={{
                        backgroundColor: "#3B82F6",
                        color: "white",
                        "&:hover": { backgroundColor: "#2563EB" },
                      }}
                    >
                      <Add />
                    </IconButton>
                  </Box>

                  <Collapse in={isExpanded} timeout="auto" unmountOnExit>
                    <Box sx={{ mt: 2 }}>
                      <TaskList
                        projectId={project.id}
                        onTasksRefresh={onTasksRefresh}
                      />
                    </Box>
                  </Collapse>
                </CardContent>
              </Card>
            );
          })}
        </Box>
      </Box>

      <EditProjectDialog
        open={editDialog.open}
        project={editDialog.project}
        onClose={() => setEditDialog({ open: false, project: null })}
        onSuccess={() => {
          onRefresh();
          setEditDialog({ open: false, project: null });
        }}
      />

      <CreateTaskDialog
        open={createTaskDialog.open}
        projectId={createTaskDialog.projectId}
        onClose={() => setCreateTaskDialog({ open: false, projectId: null })}
        onSuccess={() => {
          onTasksRefresh();
          setCreateTaskDialog({ open: false, projectId: null });
        }}
      />

      <ConfirmDialog
        open={confirmDelete.open}
        title="Delete Project"
        message="Are you sure you want to delete this project? All associated tasks will also be permanently deleted. This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        severity="error"
        onConfirm={handleDeleteConfirm}
        onCancel={handleDeleteCancel}
      />
    </>
  );
}

