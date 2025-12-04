import React, { useState } from "react";
import {
  Button,
  TextField,
  Typography,
  Container,
  Box,
  CssBaseline,
  Paper,
  Alert,
  Link,
  Stack,
  Checkbox,
  FormControlLabel,
  InputAdornment,
} from "@mui/material";

import LockIcon from "@mui/icons-material/Lock";
import PersonIcon from "@mui/icons-material/Person";

import { useNavigate } from "react-router-dom";

const Login = () => {
  const [identifier, setIdentifier] = useState(""); // email or username
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigator = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!identifier || !password) {
      setError("Please fill in all fields!");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("http://91.108.104.14:3001/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // ⚙️ Try with both username and email, depending on backend expectation
        body: JSON.stringify({
          username: identifier, 
          email: identifier,    
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message || "Unable to login!");

      //Store token and redirect
      localStorage.setItem("token", data.token);
      navigator("/home")
    } catch (err) {
      setError(err.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", backgroundColor: "transparent", p: 2 }}>
      <Container component="main" maxWidth="xs">
        <CssBaseline />
        <Paper elevation={12} sx={{ p: 4, borderRadius: 4, textAlign: 'center', background: '#fff', border: '1px solid rgba(0,0,0,0.06)', boxShadow: '0 20px 60px rgba(0,0,0,0.15)', maxWidth: '400px' }}>
           <Typography variant="h6" sx={{ mb: 3, letterSpacing: 1.2, color: '#db2777', fontWeight: 800 }}>
            Welcom to D's eduX
          </Typography>
        
          <Stack direction="row" spacing={1} justifyContent="center" sx={{ mb: 2 }}>
            <Button
              size="small"
              disableElevation
              sx={{
                px: 3,
                py: 0.8,
                borderRadius: 999,
                background: "#ff5c7a",
                color: "#fff",
                fontWeight: 700,
                textTransform: "none",
                boxShadow: "0 8px 16px rgba(255,92,122,0.3)",
                '&:hover': { background: "#ff4a6a" },
              }}
            >
              Log In
            </Button>
            <Button
              size="small"
              onClick={() => navigator('/register')}
              sx={{
                px: 3,
                py: 0.8,
                borderRadius: 999,
                color: "#333",
                fontWeight: 700,
                textTransform: "none",
                background: "#fff",
                boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
              }}
            >
              Register
            </Button>
          </Stack>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit} sx={{ width: "100%", textAlign: 'left' }}>
            <TextField
              variant="outlined"
              fullWidth
              required
              label="User Id / Email"
              name="identifier"
              autoFocus
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <PersonIcon sx={{ color: '#db2777' }} />
                  </InputAdornment>
                ),
                sx: {
                  borderRadius: 999,
                  background: '#ffe0e7',
                  color: '#111',
                  px: 1.5,
                  '& .MuiOutlinedInput-notchedOutline': { border: '0 none' },
                  '& .MuiOutlinedInput-input': { backgroundColor: 'transparent' },
                  '& input': { backgroundColor: 'transparent' },
                  '& input:-webkit-autofill': {
                    WebkitBoxShadow: '0 0 0 1000px #ffe0e7 inset',
                    WebkitTextFillColor: '#111',
                  },
                }
              }}
              InputLabelProps={{ sx: { color: '#db2777' } }}
              sx={{ mb: 1.5 }}
            />
            <TextField
              variant="outlined"
              fullWidth
              required
              label="Enter Password"
              name="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockIcon sx={{ color: '#db2777' }} />
                  </InputAdornment>
                ),
                sx: {
                  borderRadius: 999,
                  background: '#ffe0e7',
                  color: '#111',
                  px: 1.5,
                  '& .MuiOutlinedInput-notchedOutline': { border: '0 none' },
                  '& .MuiOutlinedInput-input': { backgroundColor: 'transparent' },
                  '& input': { backgroundColor: 'transparent' },
                  '& input:-webkit-autofill': {
                    WebkitBoxShadow: '0 0 0 1000px #ffe0e7 inset',
                    WebkitTextFillColor: '#111',
                  },
                }
              }}
              InputLabelProps={{ sx: { color: '#db2777' } }}
            />

            <FormControlLabel
              control={<Checkbox size="small" />}
              label={<Typography variant="caption">Remember Password</Typography>}
              sx={{ mt: 1.5 }}
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{
                mt: 2,
                borderRadius: 999,
                py: 1.2,
                background: "#ff5c7a",
                boxShadow: "0 10px 18px rgba(255,92,122,0.35)",
                '&:hover': { background: "#ff4a6a" },
              }}
              disabled={loading}
            >
              {loading ? "Signing in..." : "LOGIN"}
            </Button>

          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default Login;