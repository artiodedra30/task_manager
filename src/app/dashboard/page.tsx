"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Box,
  Container,
  Typography,
  Button,
  AppBar,
  Toolbar,
  IconButton,
  Menu,
  MenuItem,
  CircularProgress,
} from "@mui/material";
import { Add, AccountCircle, Logout } from "@mui/icons-material";

import { ProtectedRoute } from "@/components/auth";
import { useAuthStore } from "@/store/authStore";
import { useProjectStore } from "@/store/projectStore";
import { useTaskStore } from "@/store/taskStore";
import ProjectList from "@/components/dashboard/ProjectList";
import CreateProjectDialog from "@/components/dashboard/CreateProjectDialog";

export default function DashboardPage() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [createProjectOpen, setCreateProjectOpen] = useState(false);
  
  const { projects, setProjects, loading: projectLoading, setLoading: setProjectLoading } = useProjectStore();
  const { tasks, setTasks, loading: taskLoading, setLoading: setTaskLoading } = useTaskStore();

  useEffect(() => {
    if (user) {
      fetchProjects();
      fetchTasks();
    }
  }, [user]);

  const fetchProjects = async () => {
    if (!user) return;
    
    setProjectLoading(true);
    try {
      const response = await fetch(`/api/projects?userId=${user.uid}`);
      const data = await response.json();
      
      if (response.ok) {
        setProjects(data.projects);
      }
    } catch (error) {
      console.error("Error fetching projects:", error);
    } finally {
      setProjectLoading(false);
    }
  };

  const fetchTasks = async () => {
    if (!user) return;
    
    setTaskLoading(true);
    try {
      const response = await fetch(`/api/tasks?userId=${user.uid}`);
      const data = await response.json();
      
      if (response.ok) {
        setTasks(data.tasks);
      }
    } catch (error) {
      console.error("Error fetching tasks:", error);
    } finally {
      setTaskLoading(false);
    }
  };

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <ProtectedRoute>
      <Box sx={{ minHeight: "100vh", backgroundColor: "#F8FAFC" }}>
        {/* Top Navigation Bar */}
        <AppBar position="static" sx={{ backgroundColor: "#1E3A8A" }}>
          <Toolbar>
            <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700 }}>
              Task Manager Dashboard
            </Typography>
            <Button
              startIcon={<Add />}
              variant="contained"
              sx={{
                backgroundColor: "#3B82F6",
                color: "white",
                textTransform: "none",
                mr: 2,
                "&:hover": {
                  backgroundColor: "#2563EB",
                },
              }}
              onClick={() => setCreateProjectOpen(true)}
            >
              New Project
            </Button>
            <IconButton color="inherit" onClick={handleMenuOpen}>
              <AccountCircle />
            </IconButton>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
            >
              <MenuItem disabled>
                <Typography variant="body2">{user?.email}</Typography>
              </MenuItem>
              <MenuItem onClick={handleLogout}>
                <Logout fontSize="small" sx={{ mr: 1 }} />
                Logout
              </MenuItem>
            </Menu>
          </Toolbar>
        </AppBar>

        {(projectLoading || taskLoading) ? (
              <Box
              sx={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#0A1929",
              }}
            >
              <CircularProgress size={60} sx={{ color: "#3B82F6" }} />
            </Box>
        )
        : (
          <Container maxWidth="xl" sx={{ py: 4 }}>
            <Box sx={{ mb: 4 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: "#0A1929", mb: 1 }}>
                Welcome back, {user?.email?.split("@")[0]}! 👋
              </Typography>
              <Typography variant="body1" sx={{ color: "#64748B" }}>
                Manage your projects and tasks efficiently
              </Typography>
            </Box>

            {/* Statistics */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
                gap: 3,
                mb: 4,
              }}
            >
              {[
                {
                  label: "Total Projects",
                  value: projects.length,
                  color: "#3B82F6",
                },
                {
                  label: "Total Tasks",
                  value: tasks.length,
                  color: "#8B5CF6",
                },
                {
                  label: "Completed Tasks",
                  value: tasks.filter((t) => t.status === "Done").length,
                  color: "#10B981",
                },
              ].map((stat, index) => (
                <Box
                  key={index}
                  sx={{
                    p: 3,
                    backgroundColor: "white",
                    borderRadius: 2,
                    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
                    border: "1px solid #E2E8F0",
                  }}
                >
                  <Typography
                    variant="h3"
                    sx={{ color: stat.color, fontWeight: 700, mb: 1 }}
                  >
                    {stat.value}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "#64748B" }}>
                    {stat.label}
                  </Typography>
                </Box>
              ))}
            </Box>

            {/* Projects List */}
            <ProjectList onRefresh={fetchProjects} onTasksRefresh={fetchTasks} />
          </Container>
        )}

        {/* Create Project Dialog */}
        <CreateProjectDialog
          open={createProjectOpen}
          onClose={() => setCreateProjectOpen(false)}
          onSuccess={() => {
            fetchProjects();
            setCreateProjectOpen(false);
          }}
        />
      </Box>
    </ProtectedRoute>
  );
}

