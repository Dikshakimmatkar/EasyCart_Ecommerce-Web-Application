import React, { useState } from "react";
import { Box, TextField, Button, Typography } from "@mui/material";
import api from "../axios";
import { useNavigate } from "react-router-dom";

const AddProduct = () => {
  // States for product input fields
  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [rating, setRating] = useState("");

  const navigate = useNavigate(); // For navigation

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/api/products", {
        name,
        title,
        category,
        image,
        description,
        price: parseFloat(price),
        rating: parseFloat(rating) || 0,
      });
      alert("Product created successfully!"); // Success alert
      navigate("/products"); // redirect to product list
    } catch (err) {
      console.error("Create product error:", err);
      alert("Failed to create product."); // Error alert
    }
  };

  return (
    <Box
      component="form"
      sx={{
        maxWidth: 600,
        margin: "auto",
        mt: 5,
        display: "flex",
        flexDirection: "column",
        gap: 2,
      }}
      onSubmit={handleSubmit}
    >
      {/* Form Heading */}
      <Typography variant="h5">Add New Product</Typography>
      <TextField
        label="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <TextField
        label="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <TextField
        label="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        required
      />
      <TextField
        label="Image URL"
        value={image}
        onChange={(e) => setImage(e.target.value)}
      />
      <TextField
        label="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <TextField
        label="Price"
        type="number"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        required
      />
      <TextField
        label="Rating"
        type="number"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
      />

      {/* Submit Button */}
      <Button type="submit" variant="contained">
        Create Product
      </Button>
    </Box>
  );
};

export default AddProduct;
