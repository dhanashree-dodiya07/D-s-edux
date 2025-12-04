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
import { useNavigate } from "react-router-dom";

import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";

// ===== Theme Tokens (Realistic Frosted Glass) =====
const bgGradient = "#F3CCFF";
// "linear-gradient(145deg, rgba(238,242,245,1) 0%, rgba(224,231,235,1) 45%, rgba(196,208,214,1) 100%)";

const glassCard = {
  background: "rgba(255, 255, 255, 0.10)",
  backdropFilter: "blur(22px) saturate(160%)",
  WebkitBackdropFilter: "blur(22px) saturate(160%)",
  borderRadius: "20px",
  border: "1px solid rgba(255,255,255,0.6)",
  boxShadow: "0 12px 30px rgba(16,24,40,0.08), inset 0 0 0 0.6px rgba(255,255,255,0.65)",
};

const glassRow = {
  background: "rgba(255,255,255,0.08)",
  backdropFilter: "blur(10px)",
  transition: "all 220ms ease",
  borderRadius: 12,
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

const softText = "#E3E8EB"
const accent = "#7EB9B3";
const subtle = "rgba(38,50,56,0.08)";

// ===== Component =====
const Contact = () => {
  const navigate = useNavigate();
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [open, setOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    display_name: "",
    company: "",
    job_title: "",
    email: "",
    phone: "",
    notes: "",
  });

  const handleFormChange = (key, val) => setForm((s) => ({ ...s, [key]: val }));

  const resetForm = () =>
    setForm({ display_name: "", company: "", job_title: "", email: "", phone: "", notes: "" });

  // Fetch contacts
  const fetchContacts = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://91.108.104.14:3001/api/contact/all", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      const data = await res.json();
      setContacts(data.data || []);
    } catch (err) {
      console.error("Fetch Error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.replace("/login");
  };

  // Delete
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this contact?")) return;
    try {
      await fetch(`http://91.108.104.14:3001/api/contact/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setContacts((prev) => prev.filter((c) => c.id !== id));
    } catch (error) {
      console.error("Delete Error:", error);
    }
  };

  // Edit
  const handleEdit = (contact) => {
    setIsEdit(true);
    setEditId(contact.id);
    setForm({
      display_name: contact.display_name || "",
      company: contact.company || "",
      job_title: contact.job_title || "",
      email: contact.emails?.[0]?.email || "",
      phone: contact.phones?.[0]?.phone_number || "",
      notes: contact.notes || "",
    });
    setOpen(true);
  };

  // Update
  const handleUpdateContact = async () => {
    try {
      const payload = {
        display_name: form.display_name,
        company: form.company,
        job_title: form.job_title,
        emails: [{ email_type: "work", email: form.email }],
        phones: [{ phone_type: "mobile", phone_number: form.phone }],
        notes: form.notes,
      };

      await fetch(`http://91.108.104.14:3001/api/contact/update/${editId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(payload),
      });

      setOpen(false);
      setIsEdit(false);
      setEditId(null);
      fetchContacts();
    } catch (err) {
      console.error("Update Error:", err);
    }
  };

  // Add
  const handleAddContact = async () => {
    try {
      const payload = {
        display_name: form.display_name,
        company: form.company,
        job_title: form.job_title,
        emails: [{ email_type: "work", email: form.email }],
        phones: [{ phone_type: "mobile", phone_number: form.phone }],
        notes: form.notes,
      };

      await fetch("http://91.108.104.14:3001/api/contact/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(payload),
      });

      setOpen(false);
      resetForm();
      fetchContacts();
    } catch (err) {
      console.error("Add Error:", err);
    }
  };

  // Loading state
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
            Loading your contact list...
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
                {/* Using ContactsIcon for consistency; you can swap to a better icon later */}
                <ContactsIcon />
              </ListItemIcon>
              <ListItemText primary="Students" />
            </ListItemButton>
          </ListItem>
          <ListItem disablePadding>
            <ListItemButton onClick={() => navigate("/faculties")}>
              <ListItemIcon>
                <ContactsIcon />
              </ListItemIcon>
              <ListItemText primary="Faculties" />
            </ListItemButton>
          </ListItem>
        </List>
        <Box sx={{ flexGrow: 1 }} />
        <Box sx={{ p: 2 }}>
          <Button fullWidth variant="outlined" startIcon={<LogoutIcon />} onClick={handleLogout} sx={{ textTransform: "none", fontWeight: 700, borderWidth: 2, color: "#fff", borderColor: "#fff", "&:hover": { background: "rgba(255,255,255,0.15)" } }}>
            Logout
          </Button>
        </Box>
      </Drawer>

      <Box component="main" sx={{ flexGrow: 1, p: 3, display: "flex", flexDirection: "column", background: bgGradient }}>
        <Container sx={{ flexGrow: 1 }}>
          <Grid container alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
            <Typography variant="h5" sx={{ fontWeight: 800, letterSpacing: 0.2 }}>Contact Manager</Typography>
            <Button startIcon={<AddCircleOutlineIcon />} sx={glassButtonSx} onClick={() => { setIsEdit(false); resetForm(); setOpen(true); }}>New Contact</Button>
          </Grid>

          {/* Card */}
          <Card sx={{ p: 2, borderRadius: 3, ...glassCard }}>
            <TableContainer component={Paper} sx={{ background: 'transparent', boxShadow: 'none' }}>
              <Table stickyHeader>
                <TableHead>
                  <TableRow sx={{ '& th': { background: 'rgba(255,255,255,0.6)', color: '#16a34a', fontWeight: 700 } }}>
                    <TableCell>ID</TableCell>
                    <TableCell>Name</TableCell>
                    <TableCell>Company</TableCell>
                    <TableCell>Job Title</TableCell>
                    <TableCell>Email</TableCell>
                    <TableCell>Phone</TableCell>
                    <TableCell>Notes</TableCell>
                    <TableCell align="center">Actions</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                {contacts.map((c, i) => (
                  <TableRow key={c.id} hover sx={{ '&:hover': { transform: 'translateY(-2px)' }, my: 1 }}>
                    <TableCell sx={{ minWidth: 40 }}>{i + 1}</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: '#000' }}>{c.display_name}</TableCell>
                    <TableCell>{c.company || '—'}</TableCell>
                    <TableCell>{c.job_title || '—'}</TableCell>
                    <TableCell>{c.emails?.[0]?.email || '—'}</TableCell>
                    <TableCell>{c.phones?.[0]?.phone_number || '—'}</TableCell>
                    <TableCell sx={{ maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {c.notes ? `${c.notes.substring(0, 20)}${c.notes.length > 20 ? '…' : ''}` : '—'}
                    </TableCell>
                    <TableCell align="center">
                      <Tooltip title="Edit Contact">
                        <IconButton onClick={() => handleEdit(c)} sx={{ mr: 1 }}>
                          <EditIcon sx={{ color: '#4A6572' }} />
                        </IconButton>
                      </Tooltip>

                      <Tooltip title="Delete Contact">
                        <IconButton onClick={() => handleDelete(c.id)}>
                          <DeleteIcon sx={{ color: '#E57373' }} />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))}

                {contacts.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={8} align="center" sx={{ py: 6 }}>
                      <Typography sx={{ color: 'rgba(38,50,56,0.6)', fontStyle: 'italic' }}>No contacts available.</Typography>
                    </TableCell>
                  </TableRow>
                )}
                </TableBody>
              </Table>
            </TableContainer>
          </Card>
        </Container>

        {/* Modal */}
        <Modal open={open} onClose={() => setOpen(false)} closeAfterTransition>
        <Box sx={modalStyle}>
          <Typography variant="h5" sx={{ color: softText, fontWeight: 800, mb: 2 }}>
            {isEdit ? 'Update Contact' : 'Add Contact'}
          </Typography>

          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Display Name"
                value={form.display_name}
                onChange={(e) => handleFormChange('display_name', e.target.value)}
                InputProps={{ sx: { background: 'rgba(255,255,255,0.6)', borderRadius: 2 } }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Company"
                value={form.company}
                onChange={(e) => handleFormChange('company', e.target.value)}
                InputProps={{ sx: { background: 'rgba(255,255,255,0.6)', borderRadius: 2 } }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Job Title"
                value={form.job_title}
                onChange={(e) => handleFormChange('job_title', e.target.value)}
                InputProps={{ sx: { background: 'rgba(255,255,255,0.6)', borderRadius: 2 } }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Email"
                type="email"
                value={form.email}
                onChange={(e) => handleFormChange('email', e.target.value)}
                InputProps={{ sx: { background: 'rgba(255,255,255,0.6)', borderRadius: 2 } }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Phone"
                value={form.phone}
                onChange={(e) => handleFormChange('phone', e.target.value)}
                InputProps={{ sx: { background: 'rgba(255,255,255,0.6)', borderRadius: 2 } }}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Notes"
                multiline
                minRows={2}
                value={form.notes}
                onChange={(e) => handleFormChange('notes', e.target.value)}
                InputProps={{ sx: { background: 'rgba(255,255,255,0.6)', borderRadius: 2 } }}
              />
            </Grid>

            <Grid item xs={12}>
              <Button
                fullWidth
                variant="contained"
                disabled={!form.display_name || !form.email}
                onClick={isEdit ? handleUpdateContact : handleAddContact}
                sx={{ ...glassButtonSx, mt: 1 }}
              >
                {isEdit ? 'Update Contact' : 'Add Contact'}
              </Button>
            </Grid>
          </Grid>
        </Box>
        </Modal>
      </Box>
    </Box>
  );
};

export default Contact;
