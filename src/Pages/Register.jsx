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
import PersonIcon from "@mui/icons-material/Person";
import EmailIcon from "@mui/icons-material/Email";
import LockIcon from "@mui/icons-material/Lock";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!name || !email || !password || !confirmPassword) {
      setError("Please fill in all fields!");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    setLoading(true);
    try {
      const baseUrl = process.env.REACT_APP_API_BASE_URL || "http://91.108.104.14:3001";
      const response = await fetch(`${baseUrl}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        mode: "cors",
        //Using 'username' instead of 'name' to fix backend validation
        body: JSON.stringify({
          username: name,
          name,
          email,
          password,
        }),
      });

      const contentType = response.headers.get("content-type") || "";
      const payload = contentType.includes("application/json")
        ? await response.json()
        : await response.text();

      if (!response.ok) {
        const serverMsg = typeof payload === "string" ? payload : payload?.message;
        throw new Error(serverMsg || `Registration failed (${response.status})`);
      }

      setSuccess("Registration successful! Redirecting to login...");
      setName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");

      // Redirect to login after short delay
      setTimeout(() => {
        window.location.href = "/login";
      }, 1500);
    } catch (err) {
      console.error("Register error:", err);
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
            CREATE ACCOUNT
          </Typography>
        
        <Paper
          elevation={0}
          sx={{
            p: 0,
            borderRadius: 3,
            backgroundColor: "transparent",
            boxShadow: "none",
          }}
        >
          <Stack direction="row" spacing={1} justifyContent="center" sx={{ mb: 2 }}>
            <Button
              size="small"
              onClick={() => window.location.href = '/login'}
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
              Log In
            </Button>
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
              Register
            </Button>
          </Stack>

          {/* <Stack direction="row" spacing={2} justifyContent="center" sx={{ mb: 2 }}>
            <IconButton size="small" sx={{ color: "#4267B2", boxShadow: 1 }}><FacebookIcon /></IconButton>
            <IconButton size="small" sx={{ color: "#1DA1F2", boxShadow: 1 }}><TwitterIcon /></IconButton>
            <IconButton size="small" sx={{ color: "#DB4437", boxShadow: 1 }}><GoogleIcon /></IconButton>
          </Stack> */}

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}
          {success && (
            <Alert severity="success" sx={{ mb: 2 }}>
              {success}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit} sx={{ width: "100%", textAlign: 'left' }}>
            <TextField
              variant="filled"
              fullWidth
              required
              label="User Id"
              value={name}
              onChange={(e) => setName(e.target.value)}
              InputProps={{
                disableUnderline: true,
                startAdornment: (
                  <InputAdornment position="start">
                    <PersonIcon sx={{ color: '#fff' }} />
                  </InputAdornment>
                ),
                sx: { borderRadius: 999, background: '#ff5c7a', color: '#fff', px: 1.5 }
              }}
              InputLabelProps={{ sx: { color: '#ffe4ea' } }}
              sx={{ mb: 1.5 }}
            />
            <TextField
              variant="filled"
              fullWidth
              required
              label="Email Id"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              InputProps={{
                disableUnderline: true,
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailIcon sx={{ color: '#fff' }} />
                  </InputAdornment>
                ),
                sx: { borderRadius: 999, background: '#ff5c7a', color: '#fff', px: 1.5 }
              }}
              InputLabelProps={{ sx: { color: '#ffe4ea' } }}
              sx={{ mb: 1.5 }}
            />
            <TextField
              variant="filled"
              fullWidth
              required
              label="Enter Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              InputProps={{
                disableUnderline: true,
                startAdornment: (
                  <InputAdornment position="start">
                    <LockIcon sx={{ color: '#fff' }} />
                  </InputAdornment>
                ),
                sx: {
                  borderRadius: 999,
                  background: '#ff5c7a',
                  color: '#fff',
                  px: 1.5,
                  '& input': { backgroundColor: 'transparent' },
                  '& input:-webkit-autofill': {
                    WebkitBoxShadow: '0 0 0 1000px #ff5c7a inset',
                    WebkitTextFillColor: '#fff',
                  },
                }
              }}
              InputLabelProps={{ sx: { color: '#ffe4ea' } }}
              sx={{ mb: 1.5 }}
            />
            <TextField
              variant="filled"
              fullWidth
              required
              label="Confirm Password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              InputProps={{
                disableUnderline: true,
                startAdornment: (
                  <InputAdornment position="start">
                    <LockIcon sx={{ color: '#fff' }} />
                  </InputAdornment>
                ),
                sx: {
                  borderRadius: 999,
                  background: '#ff5c7a',
                  color: '#fff',
                  px: 1.5,
                  '& input': { backgroundColor: 'transparent' },
                  '& input:-webkit-autofill': {
                    WebkitBoxShadow: '0 0 0 1000px #ff5c7a inset',
                    WebkitTextFillColor: '#fff',
                  },
                }
              }}
              InputLabelProps={{ sx: { color: '#ffe4ea' } }}
            />

            <FormControlLabel
              control={<Checkbox size="small" />}
              label={<Typography variant="caption">I agree to the terms & conditions</Typography>}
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
              {loading ? "Registering..." : "REGISTER"}
            </Button>

            <Box textAlign="center" sx={{ mt: 1 }}>
              <Typography variant="body2">
                Already have an account?{" "}
                <Link href="/login" underline="hover" sx={{ fontWeight: "bold" }}>
                  Login
                </Link>
              </Typography>
            </Box>
          </Box>
        </Paper>
        </Paper>
      </Container>
    </Box>
  );
};

export default Register;
