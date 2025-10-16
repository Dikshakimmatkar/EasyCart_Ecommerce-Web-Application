// src/components/ProductList.jsx
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { setProducts } from "../../redux/actions/productActions";
import { Box, Snackbar, Alert, Slide } from "@mui/material";
import ProductComponent from "./ProductComponent";
import api from "../../axios";
import ProductCard from "../ProductCard/ProductCard";

function SlideTransition(props) {
  return <Slide {...props} direction="up" />;
}

const ProductList = () => {
  const dispatch = useDispatch();
  const [refresh, setRefresh] = useState(false);
  const role = localStorage.getItem("role");

  // ✅ Snackbar state
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const showSnackbar = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };

  const handleSnackbarClose = () => {
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  // ✅ Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get("/api/products");
        dispatch(setProducts(response.data));
      } catch (err) {
        console.error("Error fetching products:", err.message);
        showSnackbar("Failed to fetch products.", "error");
      }
    };

    fetchProducts();
  }, [dispatch, refresh]);

  // ✅ Delete product
  const handleDelete = async (id) => {
    try {
      await api.delete(`/api/products/${id}`);
      showSnackbar("Product deleted successfully!", "success");
      setRefresh(!refresh);
    } catch (err) {
      console.error("Delete failed:", err.message);
      showSnackbar("Delete failed! Please try again.", "error");
    }
  };

  // ✅ Update product (simple example)
  const handleUpdate = async (id, currentPrice) => {
    try {
      const updatedData = { price: currentPrice + 100 };
      await api.put(`/api/products/${id}`, updatedData);
      showSnackbar("Product updated successfully!", "success");
      setRefresh(!refresh);
    } catch (err) {
      console.error("Update failed:", err.message);
      showSnackbar("Update failed! Please try again.", "error");
    }
  };

  return (
    <>
      <Box
        sx={{
          minHeight: "100vh",
          backgroundColor: "#f4f4f4",
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
          mt: "10vh",
        }}
      >
        {/* ✅ Pass down role + refresh props */}
        <ProductComponent
          role={role}
          refresh={refresh}
          setRefresh={setRefresh}
          onDelete={handleDelete}
          onUpdate={handleUpdate}
        />
      </Box>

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

export default ProductList;
