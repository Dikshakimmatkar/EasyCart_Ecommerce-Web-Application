// src/pages/PaymentPage.jsx
import React, { useState } from "react";
import {
  Box,
  Typography,
  Button,
  Divider,
  Radio,
  RadioGroup,
  FormControlLabel,
  Snackbar,
  Alert,
  CircularProgress,
} from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../../axios";

const PaymentPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const { item, qty, totalAmount, address } = location.state || {};
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [loading, setLoading] = useState(false);

  const [open, setOpen] = useState(false);
  const [snackbarMsg, setSnackbarMsg] = useState("");
  const [severity, setSeverity] = useState("info");

  const handleClose = (_, reason) => {
    if (reason === "clickaway") return;
    setOpen(false);
  };

  const handlePayment = async () => {
    setLoading(true);
    try {
      const response = await api.post("/api/payment", {
        itemId: item.id,
        quantity: qty,
        totalAmount,
        paymentMethod,
        address,
      });

      if (response.data.success) {
        setSnackbarMsg("✅ Payment Successful!");
        setSeverity("success");
        setOpen(true);
        setTimeout(() => {
          navigate("/order-success", { state: { order: response.data.order } });
        }, 1500);
      } else {
        setSnackbarMsg("❌ Payment Failed. Try again!");
        setSeverity("error");
        setOpen(true);
      }
    } catch (error) {
      setSnackbarMsg("⚠️ Something went wrong!");
      setSeverity("error");
      setOpen(true);
    } finally {
      setLoading(false);
    }
  };

  if (!item) {
    return (
      <Typography variant="h6" align="center" sx={{ mt: 15 }}>
        No item selected for payment
      </Typography>
    );
  }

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
      {/* ✅ Top Section (Product + Summary) */}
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
        {/* Left: Product Details */}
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
            <Typography variant="h6" sx={{ mt: 1 }}>
              Qty: {qty}
            </Typography>
            <Typography
              variant="h6"
              sx={{ mt: 1, fontWeight: "bold", color: "green" }}
            >
              Total: ${totalAmount}
            </Typography>
          </Box>
        </Box>

        {/* Right: Payment Method */}
        <Box
          sx={{
            minWidth: { xs: "100%", md: "400px" },
            p: 3,
            border: "1px solid #e0e0e0",
            borderRadius: 2,
            backgroundColor: "#fafafa",
          }}
        >
          <Typography variant="h6" gutterBottom>
            Select Payment Method
          </Typography>
          <Divider sx={{ mb: 2 }} />

          <RadioGroup
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
          >
            <FormControlLabel
              value="upi"
              control={<Radio />}
              label="UPI (Google Pay, PhonePe, Paytm)"
            />
            <FormControlLabel
              value="card"
              control={<Radio />}
              label="Credit / Debit Card"
            />
            <FormControlLabel
              value="netbanking"
              control={<Radio />}
              label="Net Banking"
            />
            <FormControlLabel
              value="cod"
              control={<Radio />}
              label="Cash on Delivery"
            />
          </RadioGroup>
        </Box>
      </Box>

      {/* ✅ Pay Now Button */}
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
        onClick={handlePayment}
        disabled={loading}
      >
        {loading ? (
          <>
            <CircularProgress size={22} sx={{ color: "white", mr: 1 }} />
            Processing...
          </>
        ) : (
          "Pay Now"
        )}
      </Button>

      {/* ✅ Snackbar Feedback */}
      <Snackbar
        open={open}
        autoHideDuration={3000}
        onClose={handleClose}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert onClose={handleClose} severity={severity} sx={{ width: "100%" }}>
          {snackbarMsg}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default PaymentPage;
