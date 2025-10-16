import { useLocation, useNavigate } from "react-router-dom";
import React, { useState } from "react";
import {
  Box,
  Typography,
  Button,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from "@mui/material";

const CheckoutPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [address, setAddress] = useState(
    location.state?.address || {
      name: "Diksha Kimmatkar",
      city: "Nagpur",
      state: "Maharashtra",
      pin: "440001",
    }
  );

  const [openEdit, setOpenEdit] = useState(false);
  const handleEditOpen = () => setOpenEdit(true);
  const handleEditClose = () => setOpenEdit(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAddress((prev) => ({ ...prev, [name]: value }));
  };

  const { item, qty, discountedPrice } = location.state || {};

  if (!item) {
    return (
      <Typography variant="h5" align="center" sx={{ mt: 15 }}>
        No Item Selected for Checkout
      </Typography>
    );
  }

  const itemPrice = (discountedPrice * qty).toFixed(2);
  const tax = (itemPrice * 0.1).toFixed(2);
  const totalAmount = (parseFloat(itemPrice) + parseFloat(tax)).toFixed(2);

  const handleContinue = () => {
    navigate("/payment", {
      state: { item, qty, itemPrice, tax, totalAmount, address },
    });
  };

  return (
    <Box
      sx={{
        width: "100vw",
        minHeight: "100vh",
        backgroundColor: "#f4f6f8",
        pt: "15vh",
        pb: "6vh",
        px: { xs: 2, sm: 6, md: 10 },
        overflowY: "auto",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* ✅ Top Section */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "center", md: "flex-start" },
          gap: { xs: 3, md: 6 },
          mb: 5,
          backgroundColor: "#fff",
          borderRadius: 3,
          boxShadow: 3,
          p: { xs: 2, sm: 4 },
        }}
      >
        {/* Left: Item Info */}
        <Box sx={{ display: "flex", alignItems: "center", flexWrap: "wrap" }}>
          <img
            src={item.image}
            alt={item.title}
            style={{
              width: "250px",
              height: "300px",
              objectFit: "contain",
              marginRight: "2rem",
            }}
          />
          <Box
            sx={{
              textAlign: { xs: "center", sm: "left" },
              mt: { xs: 3, sm: 2 },
            }}
          >
            <Typography variant="h5" sx={{ fontWeight: "bold" }}>
              {item.title}
            </Typography>
            <Typography variant="h6" sx={{ mt: 2 }}>
              Qty: {qty}
            </Typography>
          </Box>
        </Box>

        {/* Right: Price Details */}
        <Box
          sx={{
            minWidth: { xs: "100%", md: "400px" },
            p: 2,
            border: "1px solid #e0e0e0",
            borderRadius: 2,
            backgroundColor: "#fafafa",
          }}
        >
          <Typography variant="h6" gutterBottom>
            Price Details
          </Typography>
          <Divider sx={{ mb: 2 }} />
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
            <Typography>Price ({qty})</Typography>
            <Typography>${itemPrice}</Typography>
          </Box>
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
            <Typography>Discount</Typography>
            <Typography sx={{ color: "green" }}>-20%</Typography>
          </Box>
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
            <Typography>Tax (10%)</Typography>
            <Typography>${tax}</Typography>
          </Box>
          <Divider sx={{ my: 2 }} />
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              fontWeight: "bold",
            }}
          >
            <Typography>Total</Typography>
            <Typography>${totalAmount}</Typography>
          </Box>
        </Box>
      </Box>

      {/* ✅ Address Section */}
      <Box
        sx={{
          mb: 5,
          backgroundColor: "#fff",
          borderRadius: 3,
          boxShadow: 2,
          p: { xs: 5, sm: 6 },
        }}
      >
        <Typography variant="h6">Deliver To</Typography>
        <Typography variant="body2" color="textSecondary">
          {address.name}, {address.city}, {address.state} - {address.pin}
        </Typography>
        <Typography
          variant="body2"
          color="primary"
          sx={{ mt: 1, cursor: "pointer" }}
          onClick={handleEditOpen}
        >
          Change Address
        </Typography>
      </Box>

      {/* ✅ Continue Button */}
      <Button
        variant="contained"
        color="success"
        sx={{
          py: 1.2,
          fontSize: "1rem",
          display: "block",
          mx: "auto",
          width: { xs: "90%", sm: "auto" },
        }}
        onClick={handleContinue}
      >
        Continue
      </Button>

      {/* ✅ Edit Address Dialog */}
      <Dialog open={openEdit} onClose={handleEditClose} fullWidth maxWidth="sm">
        <DialogTitle>Edit Address</DialogTitle>
        <DialogContent dividers>
          <TextField
            label="Full Name"
            name="name"
            fullWidth
            margin="dense"
            value={address.name}
            onChange={handleChange}
          />
          <TextField
            label="City"
            name="city"
            fullWidth
            margin="dense"
            value={address.city}
            onChange={handleChange}
          />
          <TextField
            label="State"
            name="state"
            fullWidth
            margin="dense"
            value={address.state}
            onChange={handleChange}
          />
          <TextField
            label="PIN Code"
            name="pin"
            fullWidth
            margin="dense"
            value={address.pin}
            onChange={handleChange}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleEditClose}>Cancel</Button>
          <Button
            variant="contained"
            color="primary"
            onClick={() => setOpenEdit(false)}
          >
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default CheckoutPage;
