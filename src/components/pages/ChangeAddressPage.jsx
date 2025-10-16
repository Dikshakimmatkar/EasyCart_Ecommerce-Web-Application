import React, { useState } from "react";
import { Box, TextField, Button, Typography } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";

const ChangeAddressPage = () => {
  const location = useLocation(); // Get data passed from previous page
  const navigate = useNavigate(); // For navigation

  // Get item info, quantity, price from state
  const { item, qty, discountedPrice } = location.state || {};

  // Address state (pre-filled if available)
  const [address, setAddress] = useState(
    location.state?.address || {
      name: "",
      city: "",
      state: "",
      pin: "",
    }
  );

  // Save address and go back to checkout page
  const handleSave = () => {
    navigate("/checkout", { state: { item, qty, discountedPrice, address } });
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#e6e7eeff", // Page background color
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        pt: { xs: 10, sm: 5 }, // top padding for mobile and larger screens
        px: 2,
        pb: 5,
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: 500,
          p: { xs: 3, sm: 4 },
          boxShadow: 3,
          borderRadius: 3,
          backgroundColor: "#fff",
        }}
      >
        {/* Page Title */}
        <Typography
          variant="h5"
          sx={{ mb: 3, textAlign: "center", fontWeight: "bold" }}
        >
          Change Address
        </Typography>

        {/* Name Field */}
        <Box sx={{ mb: 2 }}>
          <TextField
            label="Full Name"
            placeholder="Enter your full name"
            fullWidth
            value={address.name}
            onChange={(e) => setAddress({ ...address, name: e.target.value })}
          />
        </Box>

        {/* City Field */}
        <Box sx={{ mb: 2 }}>
          <TextField
            label="City"
            placeholder="Enter city"
            fullWidth
            value={address.city}
            onChange={(e) => setAddress({ ...address, city: e.target.value })}
          />
        </Box>

        {/* State Field */}
        <Box sx={{ mb: 2 }}>
          <TextField
            label="State"
            placeholder="Enter state"
            fullWidth
            value={address.state}
            onChange={(e) => setAddress({ ...address, state: e.target.value })}
          />
        </Box>

        {/* PIN Code Field */}
        <Box sx={{ mb: 3 }}>
          <TextField
            label="PIN Code"
            placeholder="Enter PIN code"
            fullWidth
            value={address.pin}
            onChange={(e) => setAddress({ ...address, pin: e.target.value })}
          />
        </Box>

        {/* Save Button */}
        <Box sx={{ textAlign: "center" }}>
          <Button
            variant="contained"
            color="primary"
            sx={{ px: 5, py: 1.5, fontSize: "1rem" }}
            onClick={handleSave}
          >
            Save Address
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default ChangeAddressPage;
