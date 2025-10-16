import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Avatar,
  Divider,
  Grid,
  Button,
  Tabs,
  Tab,
  Card,
  CardContent,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Snackbar,
  Alert,
  Slide,
  Paper,
} from "@mui/material";
import api from "../../axios";
import { useNavigate } from "react-router-dom";

function SlideTransition(props) {
  return <Slide {...props} direction="up" />;
}

const ProfilePage = () => {
  const [user, setUser] = useState(null);
  const [tabValue, setTabValue] = useState(0);
  const [openEdit, setOpenEdit] = useState(false);
  const [editData, setEditData] = useState({
    username: "",
    email: "",
    phone: "",
    address: "",
  });

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get("/auth/me");
        setUser(response.data);
      } catch (err) {
        console.error("Error fetching profile:", err);
        showSnackbar("Failed to load profile.", "error");
      }
    };
    fetchProfile();
  }, []);

  const handleTabChange = (event, newValue) => setTabValue(newValue);

  const handleEditOpen = () => {
    setEditData({
      username: user.username || "",
      email: user.email || "",
      phone: user.phone || "",
      address: user.address || "",
    });
    setOpenEdit(true);
  };

  const handleEditClose = () => setOpenEdit(false);

  const handleChange = (e) =>
    setEditData({ ...editData, [e.target.name]: e.target.value });

  const showSnackbar = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };

  const handleSnackbarClose = () =>
    setSnackbar((prev) => ({ ...prev, open: false }));

  const handleSave = async () => {
    try {
      const response = await api.put("/auth/update", editData);

      if (response.status === 200) {
        setUser(response.data);
        setOpenEdit(false);
        showSnackbar("Profile updated successfully!", "success");
      } else {
        showSnackbar("Failed to update profile.", "error");
        console.error("Update response:", response);
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      showSnackbar(
        error.response?.data?.error || "Failed to update profile. Try again.",
        "error"
      );
    }
  };

  if (!user) {
    return (
      <Box sx={{ pt: "12vh", textAlign: "center" }}>
        <Typography>Loading profile...</Typography>
      </Box>
    );
  }

  return (
    <>
      {/* ✅ Fullscreen Profile Layout */}
      <Box
        sx={{
          width: "100vw",
          minHeight: "100vh",
          backgroundColor: "#f5f7fa",
          pt: "12vh", // adjust based on your navbar height
          pb: "6vh",
          px: { xs: 2, sm: 5, md: 10 },
          overflowY: "auto",
        }}
      >
        {/* ✅ Profile Header */}
        <Box
          sx={{
            background: "linear-gradient(135deg, #5c3ad8ff 30%, #685da7ff 90%)",
            color: "white",
            p: { xs: 3, sm: 5 },
            borderRadius: 3,
            boxShadow: 3,
            display: "flex",
            alignItems: "center",
            gap: 3,
            flexWrap: "wrap",
            mb: 5,
          }}
        >
          <Avatar
            sx={{
              width: 100,
              height: 100,
              bgcolor: "white",
              color: "#1976d2",
              fontSize: "2rem",
              border: "3px solid #ffffffaa",
            }}
          >
            {user.username?.charAt(0).toUpperCase()}
          </Avatar>

          <Box>
            <Typography variant="h4" sx={{ fontWeight: "bold" }}>
              {user.username}
            </Typography>
            <Typography variant="body1" sx={{ opacity: 0.9 }}>
              {user.role}
            </Typography>
          </Box>
        </Box>

        {/* ✅ Tabs Section */}
        <Paper
          elevation={3}
          sx={{
            borderRadius: 3,
            overflow: "hidden",
            backgroundColor: "#fff",
          }}
        >
          <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
            <Tabs
              value={tabValue}
              onChange={handleTabChange}
              variant="scrollable"
              scrollButtons="auto"
              textColor="primary"
              indicatorColor="primary"
            >
              <Tab label="Profile Info" />
              <Tab label="My Orders" />
              <Tab label="Wishlist" />
            </Tabs>
          </Box>

          {/* ✅ Tab Content */}
          <Box sx={{ p: { xs: 3, sm: 5 } }}>
            {/* PROFILE INFO TAB */}
            {tabValue === 0 && (
              <>
                <Typography
                  variant="h5"
                  sx={{ mb: 3, fontWeight: "bold", color: "#1976d2" }}
                >
                  Profile Information
                </Typography>

                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Email
                    </Typography>
                    <Typography variant="body1">{user.email}</Typography>
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Phone
                    </Typography>
                    <Typography variant="body1">
                      {user.phone || "Not provided"}
                    </Typography>
                  </Grid>

                  <Grid item xs={12}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Address
                    </Typography>
                    <Typography variant="body1">
                      {user.address || "Not provided"}
                    </Typography>
                  </Grid>
                </Grid>

                <Divider sx={{ my: 4 }} />

                <Box
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 2,
                    justifyContent: "flex-end",
                  }}
                >
                  <Button
                    variant="outlined"
                    color="primary"
                    onClick={handleEditOpen}
                  >
                    Edit Profile
                  </Button>
                  <Button
                    variant="contained"
                    color="error"
                    onClick={() => {
                      navigate("/");
                      showSnackbar("Logged out successfully.", "info");
                    }}
                  >
                    Logout
                  </Button>
                </Box>
              </>
            )}

            {/* MY ORDERS TAB */}
            {tabValue === 1 && (
              <>
                <Typography
                  variant="h5"
                  sx={{ mb: 3, fontWeight: "bold", color: "#1976d2" }}
                >
                  My Orders
                </Typography>

                {[1, 2, 3].map((order) => (
                  <Card
                    key={order}
                    sx={{ mb: 2, borderRadius: 2, boxShadow: 2, p: 2 }}
                  >
                    <CardContent>
                      <Typography variant="h6">Order #{order}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        Status: Delivered
                      </Typography>
                      <Typography variant="body2">
                        Total: $120.00 | Date: 2025-10-05
                      </Typography>
                    </CardContent>
                  </Card>
                ))}
              </>
            )}

            {/* WISHLIST TAB */}
            {tabValue === 2 && (
              <>
                <Typography
                  variant="h5"
                  sx={{ mb: 3, fontWeight: "bold", color: "#1976d2" }}
                >
                  Wishlist
                </Typography>

                <Grid container spacing={2}>
                  {[1, 2].map((item) => (
                    <Grid item xs={12} sm={6} md={4} key={item}>
                      <Card
                        sx={{
                          p: 2,
                          borderRadius: 2,
                          boxShadow: 2,
                          height: "100%",
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "space-between",
                        }}
                      >
                        <CardContent>
                          <Typography variant="subtitle1" fontWeight="bold">
                            Product {item}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            $49.99
                          </Typography>
                        </CardContent>
                        <Button variant="contained" size="small">
                          View Product
                        </Button>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              </>
            )}
          </Box>
        </Paper>
      </Box>

      {/* ✅ Edit Profile Modal */}
      <Dialog open={openEdit} onClose={handleEditClose} fullWidth maxWidth="sm">
        <DialogTitle>Edit Profile</DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <TextField
            label="Username"
            name="username"
            fullWidth
            margin="normal"
            value={editData.username}
            onChange={handleChange}
          />
          <TextField
            label="Email"
            name="email"
            fullWidth
            margin="normal"
            value={editData.email}
            onChange={handleChange}
          />
          <TextField
            label="Phone"
            name="phone"
            fullWidth
            margin="normal"
            value={editData.phone}
            onChange={handleChange}
          />
          <TextField
            label="Address"
            name="address"
            fullWidth
            margin="normal"
            value={editData.address}
            onChange={handleChange}
            multiline
            rows={3}
          />
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={handleEditClose} color="secondary">
            Cancel
          </Button>
          <Button onClick={handleSave} variant="contained" color="primary">
            Save
          </Button>
        </DialogActions>
      </Dialog>

      {/* ✅ Snackbar Notification */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        TransitionComponent={SlideTransition}
      >
        <Alert
          onClose={handleSnackbarClose}
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default ProfilePage;
