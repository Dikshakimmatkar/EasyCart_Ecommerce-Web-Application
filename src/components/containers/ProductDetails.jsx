import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import {
  selectedProduct,
  removeSelectedProduct,
} from "../redux/actions/productActions";
import { Box, Typography, Button, Snackbar, Alert } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { addToCart } from "../redux/actions/cartActions";

const ProductDetails = () => {
  const [open, setOpen] = useState(false); // state for showing "added to cart" popup
  const product = useSelector((state) => state.selectedProduct); // get selected product from redux
  const { image, title, price, category, description } = product;
  const { productId } = useParams(); // get productId from URL
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // state for Snackbar (not used here, optional)
  const [openSnackbar, setOpenSnackbar] = useState(false);

  // function to fetch product details from backend
  const fetchProductDetails = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8080/api/products/${productId}`
      );
      dispatch(selectedProduct(response.data)); // store product in redux
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  useEffect(() => {
    if (productId && productId !== "") fetchProductDetails(); // fetch details when component loads
    return () => {
      dispatch(removeSelectedProduct()); // clear selected product when unmount
    };
  }, [productId]);

  // Show loading state if product is not yet loaded
  if (Object.keys(product).length === 0) {
    return (
      <Box sx={{ mt: 15, textAlign: "center" }}>
        <Typography variant="h6">...Loading</Typography>
      </Box>
    );
  }

  // add product to cart
  const handleAddToCart = () => {
    dispatch(addToCart(product));
    setOpen(true); // show "added to cart" popup
    setTimeout(() => setOpen(false), 2000); // hide popup after 2 seconds
  };

  return (
    <Box
      sx={{
        mt: "10vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: 4,
        backgroundColor: "#e6e7eeff",
        borderRadius: 2,
        minHeight: "90vh",
        width: "100%",
        px: { xs: 2, sm: 4 },
        py: { xs: 3, sm: 5 },
        flexDirection: { xs: "column", md: "row" }, // column on mobile, row on desktop
      }}
    >
      {/* Image Column */}
      <Box
        sx={{
          flex: 1,
          maxWidth: 500,
          p: 3,
          backgroundColor: "#ffffff",
          borderRadius: 3,
          boxShadow: "0 6px 16px rgba(0,0,0,0.05)",
        }}
      >
        <Box
          component="img"
          src={image}
          alt={title}
          sx={{
            width: "100%",
            maxHeight: 500,
            objectFit: "contain",
            backgroundColor: "#f1f1f1",
            borderRadius: 2,
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
          }}
        />
      </Box>

      {/* Details Column */}
      <Box
        sx={{
          flex: 2,
          maxWidth: 500,
          //maxHeight: 900,
          p: 2,
          backgroundColor: "#f1f1f1",
          borderRadius: 2,
          boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
        }}
      >
        {/* Product Title */}
        <Typography variant="h4" sx={{ mb: 2, fontWeight: "bold" }}>
          {title}
        </Typography>

        {/* Price */}
        <Typography
          variant="h5"
          sx={{
            backgroundColor: "#f2711c",
            display: "inline-block",
            p: "4px 12px",
            borderRadius: 1,
            color: "#fff",
            mb: 2,
          }}
        >
          ${price}
        </Typography>

        {/* Category */}
        <Typography
          variant="subtitle1"
          sx={{ color: "#8b4513", mb: 2, fontWeight: 500 }}
        >
          {category}
        </Typography>

        {/* Description */}
        <Typography variant="body1" sx={{ lineHeight: 1.6 }}>
          {description}
        </Typography>

        {/* Link to more details */}
        <Typography
          variant="body2"
          sx={{ lineHeight: 1.6, cursor: "pointer", color: "#4e4cc2ff" }}
          onClick={() =>
            navigate(`/product/${productId}`, { state: { product } })
          }
        >
          ....Other Details
        </Typography>

        {/* Add to Cart Button */}
        <Button
          variant="contained"
          color="primary"
          size="large"
          sx={{
            mt: 3,
            borderRadius: "8px",
            px: 4,
            py: 1,
            textTransform: "none",
            fontWeight: "bold",
            backgroundColor: "#4e4cc2ff",
            "&:hover": { backgroundColor: "#3b3fa8ff" },
          }}
          onClick={handleAddToCart}
        >
          Add to Cart
        </Button>
      </Box>

      {/* Snackbar to show success message */}
      <Snackbar
        open={open}
        autoHideDuration={2000}
        onClose={() => setOpen(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={() => setOpen(false)}
          severity="success"
          sx={{ width: "100%" }}
        >
          Item added to cart!
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default ProductDetails;
