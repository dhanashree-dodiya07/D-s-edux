import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  CircularProgress,
  IconButton,
  Tooltip,
  Button,
  Modal,
  Box,
  TextField,
  Card,
  Grid,
  Container,
  Stack,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import ContactsIcon from "@mui/icons-material/Contacts";
import GroupsIcon from "@mui/icons-material/Groups";
import SchoolIcon from "@mui/icons-material/School";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import { useNavigate } from "react-router-dom";

// ===== Theme Tokens (Realistic Frosted Glass) =====
const bgGradient = "#F3CCFF";

const glassCard = {
  background: "rgba(255, 255, 255, 0.10)",
  backdropFilter: "blur(22px) saturate(160%)",
  WebkitBackdropFilter: "blur(22px) saturate(160%)",
  borderRadius: "20px",
  border: "1px solid rgba(255,255,255,0.6)",
  boxShadow: "0 12px 30px rgba(16,24,40,0.08), inset 0 0 0 0.6px rgba(255,255,255,0.65)",
};

const modalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: { xs: "92%", sm: 520 },
  background: "rgba(255,255,255,0.12)",
  backdropFilter: "blur(26px) saturate(170%)",
  WebkitBackdropFilter: "blur(26px) saturate(170%)",
  borderRadius: "22px",
  border: "1px solid rgba(255,255,255,0.65)",
  boxShadow:
    "0 18px 45px rgba(16,24,40,0.14), inset 0 0 1px rgba(255,255,255,0.8)",
  p: 4,
  color: "#263238",
};

const glassButtonSx = {
  borderRadius: 14,
  px: 3,
  py: 1.1,
  color: "#f1f2ebff",
  fontWeight: 700,
  boxShadow: "0 6px 18px rgba(16,24,40,0.08)",
  border: "1px solid rgba(255,255,255,0.75)",
  transition: "transform 200ms ease, box-shadow 200ms ease",
  '&:hover': {
    transform: 'translateY(-3px)',
    boxShadow: '0 14px 36px rgba(16,24,40,0.12)'
  }
};

const softText = "#E3E8EB";
const accent = "#7EB9B3";

// ===== Component =====
// This component talks to: https://67b6df002bddacfb270ca144.mockapi.io/Student
// Model fields (case-sensitive): { id, Name, PhoneNo, email }

const StudentManager = () => {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  const [open, setOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({ Name: "", PhoneNo: "", email: "" });

  const API_BASE = "https://67b6df002bddacfb270ca144.mockapi.io/Student";

  const handleFormChange = (key, val) => setForm((s) => ({ ...s, [key]: val }));
  const resetForm = () => setForm({ Name: "", PhoneNo: "", email: "" });

  // Fetch students
  const fetchStudents = async () => {
    setLoading(true);
    try {
      const res = await fetch(API_BASE);
      const data = await res.json();
      setStudents(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Fetch Error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.replace("/login");
  };

  // Delete
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;
    try {
      await fetch(`${API_BASE}/${id}`, { method: "DELETE" });
      setStudents((prev) => prev.filter((s) => s.id !== id));
    } catch (error) {
      console.error("Delete Error:", error);
    }
  };

  // Edit
  const handleEdit = (student) => {
    setIsEdit(true);
    setEditId(student.id);
    setForm({ Name: student.Name || "", PhoneNo: student.PhoneNo || "", email: student.email || "" });
    setOpen(true);
  };

  // Update
  const handleUpdateStudent = async () => {
    try {
      const payload = { Name: form.Name, PhoneNo: form.PhoneNo, email: form.email };
      await fetch(`${API_BASE}/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      setOpen(false);
      setIsEdit(false);
      setEditId(null);
      fetchStudents();
    } catch (err) {
      console.error("Update Error:", err);
    }
  };

  // Add
  const handleAddStudent = async () => {
    try {
      const payload = { Name: form.Name, PhoneNo: form.PhoneNo, email: form.email };
      await fetch(API_BASE, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      setOpen(false);
      resetForm();
      fetchStudents();
    } catch (err) {
      console.error("Add Error:", err);
    }
  };

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: bgGradient,
          p: 3,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <CircularProgress />
          <Typography ml={2} sx={{ color: softText }}>
            Loading student list...
          </Typography>
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      <Drawer
        variant="permanent"
        sx={{
          width: 240,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: 240,
            boxSizing: "border-box",
            borderRight: "1px solid rgba(255,255,255,0.3)",
            background: "#A555EC",
            backdropFilter: "blur(8px)",
            color: "#fff",
          },
          "& .MuiListItemIcon-root": { color: "#fff" },
        }}
        open
      >
        <Box sx={{ p: 2 }}>
          <Typography onClick={() => navigate("/home")} sx={{ fontWeight: 800, color: "#fff", cursor: "pointer", userSelect: "none" }}>
            D's eduX
          </Typography>
        </Box>

        <List>
          <ListItem disablePadding>
            <ListItemButton onClick={() => navigate("/contact")}>
              <ListItemIcon>
                <ContactsIcon />
              </ListItemIcon>
              <ListItemText primary="Contacts" />
            </ListItemButton>
          </ListItem>
          <ListItem disablePadding>
            <ListItemButton onClick={() => navigate("/students")}>
              <ListItemIcon>
                <GroupsIcon />
              </ListItemIcon>
              <ListItemText primary="Students" />
            </ListItemButton>
          </ListItem>
          <ListItem disablePadding>
            <ListItemButton onClick={() => navigate("/faculties")}>
              <ListItemIcon>
                <SchoolIcon />
              </ListItemIcon>
              <ListItemText primary="Faculties" />
            </ListItemButton>
          </ListItem>
        </List>
        <Box sx={{ flexGrow: 1 }} />
        <Box sx={{ p: 2 }}>
          <Button fullWidth variant="outlined" startIcon={<LogoutIcon />} onClick={handleLogout} sx={{ textTransform: "none", fontWeight: 700, borderWidth: 2, color: "#fff", borderColor: "#fff", "&:hover": { background: "rgba(255,255,255,0.15)" } }}>Logout</Button>
        </Box>
      </Drawer>

      <Box component="main" sx={{ flexGrow: 1, p: 3, display: "flex", flexDirection: "column", background: bgGradient, fontFamily: "Inter, Roboto, Arial" }}>
        <Container sx={{ flexGrow: 1 }}>
          <Grid container alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
            <Typography variant="h5" sx={{ fontWeight: 800, letterSpacing: 0.2 }}>Student Manager</Typography>
            <Button startIcon={<AddCircleOutlineIcon />} sx={glassButtonSx} onClick={() => { setIsEdit(false); resetForm(); setOpen(true); }}>New Student</Button>
          </Grid>

          <Card sx={{ p: 2, borderRadius: 3, ...glassCard }}>
            <TableContainer component={Paper} sx={{ background: "transparent", boxShadow: "none" }}>
              <Table stickyHeader>
                <TableHead>
                  <TableRow sx={{ '& th': { background: 'rgba(255,255,255,0.6)', color: '#16a34a', fontWeight: 700 } }}>
                    <TableCell>ID</TableCell>
                    <TableCell>Name</TableCell>
                    <TableCell>Phone</TableCell>
                    <TableCell>Email</TableCell>
                    <TableCell align="center">Actions</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {students.map((s, i) => (
                    <TableRow key={s.id} hover sx={{ '&:hover': { transform: 'translateY(-2px)' }, my: 1 }}>
                      <TableCell sx={{ minWidth: 40 }}>{i + 1}</TableCell>
                      <TableCell sx={{ fontWeight: 700, color: '#000' }}>{s.Name}</TableCell>

                      <TableCell>{s.PhoneNo || '—'}</TableCell>
                      <TableCell>{s.email || '—'}</TableCell>
                      <TableCell align="center">
                        <Tooltip title="Edit Student">
                          <IconButton onClick={() => handleEdit(s)} sx={{ mr: 1 }}>
                            <EditIcon sx={{ color: '#4A6572' }} />
                          </IconButton>
                        </Tooltip>

                        <Tooltip title="Delete Student">
                          <IconButton onClick={() => handleDelete(s.id)}>
                            <DeleteIcon sx={{ color: '#E57373' }} />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  ))}

                  {students.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={5} align="center" sx={{ py: 6 }}>
                        <Typography sx={{ color: 'rgba(38,50,56,0.6)', fontStyle: 'italic' }}>No students available.</Typography>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Card>
        </Container>

        <Modal open={open} onClose={() => setOpen(false)} closeAfterTransition>
          <Box sx={modalStyle}>
            <Typography variant="h5" sx={{ color: softText, fontWeight: 800, mb: 2 }}>
              {isEdit ? 'Update Student' : 'Add Student'}
            </Typography>

            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Name"
                  value={form.Name}
                  onChange={(e) => handleFormChange('Name', e.target.value)}
                  InputProps={{ sx: { background: 'rgba(255,255,255,0.6)', borderRadius: 2 } }}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Phone No"
                  value={form.PhoneNo}
                  onChange={(e) => handleFormChange('PhoneNo', e.target.value)}
                  InputProps={{ sx: { background: 'rgba(255,255,255,0.6)', borderRadius: 2 } }}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Email"
                  type="email"
                  value={form.email}
                  onChange={(e) => handleFormChange('email', e.target.value)}
                  InputProps={{ sx: { background: 'rgba(255,255,255,0.6)', borderRadius: 2 } }}
                />
              </Grid>

              <Grid item xs={12}>
                <Button
                  fullWidth
                  variant="contained"
                  disabled={!form.Name || !form.email}
                  onClick={isEdit ? handleUpdateStudent : handleAddStudent}
                  sx={{ ...glassButtonSx, mt: 1 }}
                >
                  {isEdit ? 'Update Student' : 'Add Student'}
                </Button>
              </Grid>
            </Grid>
          </Box>
        </Modal>
      </Box>
    </Box>
  );
};

export default StudentManager;