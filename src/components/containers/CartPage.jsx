import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "../../redux/actions/cartActions";
import {
  Box,
  Typography,
  Button,
  Select,
  MenuItem,
  Card,
  CardContent,
  CardActions,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const CartPage = () => {
  const cartItems = useSelector((state) => state.cart.cartItems);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [quantities, setQuantities] = useState({});

  const handleQtyChange = (id, qty) => {
    setQuantities((prev) => ({ ...prev, [id]: qty }));
  };

  const getDeliveryDate = () => {
    const date = new Date();
    date.setDate(date.getDate() + 5);
    return date.toDateString();
  };

  // 🛒 Empty cart layout
  if (cartItems.length === 0) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          backgroundColor: "#e6e7eeff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          pt: "12vh",
        }}
      >
        <Typography variant="h5" sx={{ fontWeight: "bold" }}>
          Cart is Empty
        </Typography>
      </Box>
    );
  }

  // ✅ Main layout
  return (
    <Box
      sx={{
        backgroundColor: "#e6e7eeff",
        minHeight: "100vh",
        width: "100%",
        overflowY: "auto", // allows vertical scroll
        display: "flex",
        justifyContent: "center",
        pt: { xs: "12vh", sm: "12vh" }, // leave space for fixed navbar
        pb: 6,
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: "1100px", // same as checkout page
          px: { xs: 2, sm: 3, md: 4 },
        }}
      >
        {/* 🏷️ Page Title */}
        <Typography
          variant="h4"
          gutterBottom
          sx={{
            fontWeight: "bold",
            textAlign: { xs: "center", sm: "left" },
            fontSize: { xs: "1.5rem", sm: "2rem", md: "2.5rem" },
            mb: 3,
          }}
        >
          Your Cart
        </Typography>

        {/* 🧩 Cart Items */}
        {cartItems.map((item) => {
          const qty = quantities[item.id] || 1;
          const discountPercent = 20;
          const discountedPrice = (
            item.price - (item.price * discountPercent) / 100
          ).toFixed(2);
          const totalPrice = (discountedPrice * qty).toFixed(2);

          return (
            <Card
              key={item.id}
              sx={{
                mb: 3,
                borderRadius: 3,
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                backgroundColor: "#f6f9fc",
                p: { xs: 1, sm: 2 },
              }}
            >
              <CardContent
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  gap: 2,
                  alignItems: { xs: "center", sm: "flex-start" },
                }}
              >
                {/* 🖼️ Product Image */}
                <Box
                  component="img"
                  src={item.image}
                  alt={item.title}
                  sx={{
                    width: { xs: "100%", sm: "140px" },
                    height: { xs: "auto", sm: "160px" },
                    objectFit: "contain",
                    background: "white",
                    borderRadius: 1,
                    p: 1,
                  }}
                />

                {/* 📄 Product Details */}
                <Box sx={{ flex: 1, textAlign: { xs: "center", sm: "left" } }}>
                  <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                    {item.title}
                  </Typography>

                  <Typography variant="h6" sx={{ fontWeight: "bold", color: "green" }}>
                    ${discountedPrice}{" "}
                    <Typography
                      component="span"
                      sx={{
                        textDecoration: "line-through",
                        color: "gray",
                        ml: 1,
                        fontSize: "14px",
                      }}
                    >
                      ${item.price}
                    </Typography>{" "}
                    <Typography
                      component="span"
                      sx={{ color: "red", ml: 1, fontSize: "14px" }}
                    >
                      ({discountPercent}% OFF)
                    </Typography>
                  </Typography>

                  <Box sx={{ mt: 1, display: "flex", alignItems: "center", justifyContent: { xs: "center", sm: "flex-start" } }}>
                    <Typography variant="body2" sx={{ fontWeight: "bold" }}>
                      Qty:
                    </Typography>
                    <Select
                      value={qty}
                      size="small"
                      sx={{ width: "80px", ml: 2 }}
                      onChange={(e) => handleQtyChange(item.id, e.target.value)}
                    >
                      {[1, 2, 3, 4, 5].map((q) => (
                        <MenuItem key={q} value={q}>
                          {q}
                        </MenuItem>
                      ))}
                    </Select>
                  </Box>

                  <Typography variant="body1" sx={{ mt: 1, fontWeight: "bold" }}>
                    Total: ${totalPrice}
                  </Typography>

                  <Typography variant="body2" sx={{ mt: 1, color: "green" }}>
                    Delivery by <b>{getDeliveryDate()}</b>
                  </Typography>
                </Box>
              </CardContent>

              {/* 🎯 Action Buttons */}
              <CardActions
                sx={{
                  justifyContent: { xs: "center", sm: "flex-start" },
                  flexWrap: "wrap",
                  gap: 1,
                  p: 2,
                }}
              >
                <Button
                  variant="contained"
                  color="success"
                  onClick={() =>
                    navigate("/checkout", {
                      state: { item, qty, discountedPrice },
                    })
                  }
                >
                  Buy This Now
                </Button>

                <Button
                  variant="outlined"
                  color="warning"
                  onClick={() =>
                    dispatch({ type: "SAVE_FOR_LATER", payload: item })
                  }
                >
                  Save for Later
                </Button>

                <Button
                  variant="contained"
                  color="error"
                  onClick={() => dispatch(removeFromCart(item.id))}
                >
                  Remove
                </Button>
              </CardActions>
            </Card>
          );
        })}
      </Box>
    </Box>
  );
};

export default CartPage;
