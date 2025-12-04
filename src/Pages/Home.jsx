import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Stack,
  Container,
  Grid,
  Paper,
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
import SchoolIcon from "@mui/icons-material/School";
import SecurityIcon from "@mui/icons-material/Security";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import PublicIcon from "@mui/icons-material/Public";
import GroupsIcon from "@mui/icons-material/Groups";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";

function Home() {
  const navigate = useNavigate();

  const [auth, setAuth] = useState({
    checked: false,
    isAuthenticated: false,
    token: null,
  });

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setAuth({ checked: true, isAuthenticated: true, token });
    } else {
      setAuth({ checked: true, isAuthenticated: false, token: null });
      window.location.replace("/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.replace("/login");
  };

  if (!auth.checked) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#F3CCFF",
        }}
      >
        <CircularProgress sx={{ color: "#90caf9" }} />
        <Typography
          variant="h6"
          color="white"
          sx={{ ml: 2, fontWeight: 500 }}
        >
          Checking authentication...
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", background: "#F3CCFF" }}>
      {(() => {
        const drawerWidth = 240;
        return (
          <>
            <Drawer
              variant="permanent"
              sx={{
                width: drawerWidth,
                flexShrink: 0,
                "& .MuiDrawer-paper": {
                  width: drawerWidth,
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
                <Typography
                  onClick={() => navigate("/home")}
                  sx={{ fontWeight: 800, color: "#fff", cursor: "pointer", userSelect: "none" }}
                >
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
                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<LogoutIcon />}
                  onClick={handleLogout}
                  sx={{
                    textTransform: "none",
                    fontWeight: 700,
                    borderWidth: 2,
                    color: "#fff",
                    borderColor: "#fff",
                    "&:hover": { background: "rgba(255,255,255,0.15)" },
                  }}
                >
                  Logout
                </Button>
              </Box>
            </Drawer>

            <Box
              component="main"
              sx={{
                flexGrow: 1,
                p: 3,
                display: "flex",
                flexDirection: "column",
                background: "#F3CCFF",
              }}
            >
              {/* Hero Section */}
              <Box
                sx={{
                  position: "relative",
                  borderRadius: 3,
                  overflow: "hidden",
                  background:
                    "url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1600&auto=format&fit=crop') center/cover no-repeat",
                  minHeight: { xs: 320, md: 420 },
                }}
              >
                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(180deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.45) 100%)",
                  }}
                />
                <Container sx={{ position: "relative", zIndex: 1, py: { xs: 6, md: 8 } }}>
                  <Paper elevation={0} sx={{
                    maxWidth: 640,
                    p: { xs: 2, md: 3 },
                    borderRadius: 2,
                    background: "rgba(255,255,255,0.7)",
                    backdropFilter: "blur(8px)",
                  }}>
                    <Typography variant="body2" sx={{ color: "#111827", mb: 1 }}>
                      Welcome to our...
                    </Typography>
                    <Typography variant="h5" sx={{ fontWeight: 800, color: "#111827", mb: 1 }}>
                      The largest education app for seamless student–instructor connection
                    </Typography>
                    <Typography sx={{ color: "#374151" }}>
                      Online education that fosters interactive learning experiences.
                    </Typography>
                  </Paper>

                  <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ mt: 2 }}>
                    <Button
                      variant="contained"
                      sx={{
                        px: 2.2,
                        py: 1,
                        borderRadius: 2,
                        background: "#000",
                        color: "#fff",
                        textTransform: "none",
                      }}
                    >
                      Get it on Google Play
                    </Button>
                    <Button
                      variant="contained"
                      sx={{
                        px: 2.2,
                        py: 1,
                        borderRadius: 2,
                        background: "#111827",
                        color: "#fff",
                        textTransform: "none",
                      }}
                    >
                      Get it on Apple store
                    </Button>
                  </Stack>
                </Container>
              </Box>

              {/* Why choose us */}
              <Container sx={{ py: 6 }}>
                <Box textAlign="center" sx={{ mb: 3 }}>
                  <Typography variant="h5" sx={{ fontWeight: 800, color: "#0f172a", mb: 1 }}>
                    Why choose us?
                  </Typography>
                  <Typography sx={{ color: "#475569" }}>
                    Education with us can change your future. So what are you waiting for?
                  </Typography>
                </Box>

                <Grid container spacing={2}>
                  {[
                    {
                      icon: <SchoolIcon />,
                      title: "Convenience",
                      desc: "Learning at your pace, in your place.",
                    },
                    {
                      icon: <SecurityIcon />,
                      title: "Elegant",
                      desc: "Modern design with strong security.",
                    },
                    {
                      icon: <AttachMoneyIcon />,
                      title: "Affordable",
                      desc: "Quality education that’s easy on budget.",
                    },
                    {
                      icon: <PublicIcon />,
                      title: "Reachable",
                      desc: "Access from anywhere, any device.",
                    },
                    {
                      icon: <GroupsIcon />,
                      title: "Professionals",
                      desc: "Learn with experienced instructors.",
                    },
                    {
                      icon: <WorkspacePremiumIcon />,
                      title: "Skillful",
                      desc: "Gain practical, job-ready skills.",
                    },
                  ].map((f, i) => (
                    <Grid key={i} item xs={12} sm={6} md={4}>
                      <Paper sx={{ p: 3, borderRadius: 2, background: "#e2f0ea" }}>
                        <Stack direction="row" spacing={2} alignItems="flex-start">
                          <Box
                            sx={{
                              height: 44,
                              width: 44,
                              borderRadius: 2,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              color: "#0f766e",
                              background: "#d1fae5",
                            }}
                          >
                            {f.icon}
                          </Box>
                          <Box>
                            <Typography sx={{ fontWeight: 700, mb: 0.5 }}>
                              {f.title}
                            </Typography>
                            <Typography sx={{ color: "#334155", fontSize: 14 }}>
                              {f.desc}
                            </Typography>
                          </Box>
                        </Stack>
                      </Paper>
                    </Grid>
                  ))}
                </Grid>
              </Container>
            </Box>
          </>
        );
      })()}
    </Box>
  );
}

export default Home;