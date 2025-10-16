import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Box, Typography, Grid, Card, CardMedia } from "@mui/material";
import { useParams } from "react-router-dom";
import api from "../../axios";

// Action to store selected product in Redux
import { selectedProduct } from "../../redux/actions/productActions";

const ProductFullDetails = () => {
  const dispatch = useDispatch();
  const { productId } = useParams(); // get productId from URL
  const product = useSelector((state) => state.selectedProduct); // get product from Redux

  // Fetch product details from backend when component mounts or productId changes
  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        const response = await api.get(`/api/products/${productId}`);

        dispatch(selectedProduct(response.data));

        dispatch(selectedProduct(response.data)); // save product to Redux
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };

    if (productId) {
      fetchProductDetails();
    }
  }, [productId, dispatch]);

  // Show nothing if product is not available
  if (!product || Object.keys(product).length === 0) {
    return null;
  }

  const { image, title, price, category, description } = product;

  // Sample image gallery (main + placeholder images)
  const imageGallery = [
    image,
    "https://via.placeholder.com/300x300.png?text=Side+View",
    "https://via.placeholder.com/300x300.png?text=Back+View",
  ];

  // Sample customer reviews
  const reviews = [
    { id: 1, name: "Amit Sharma", comment: "Amazing product!", rating: 4.5 },
    { id: 2, name: "Pooja Verma", comment: "Value for money.", rating: 4 },
    { id: 3, name: "Ravi Singh", comment: "Could be better.", rating: 3.5 },
  ];

  return (
    <Box
      sx={{
        mt: "10vh",
        px: { xs: 2, sm: 4, md: 6 },
        py: { xs: 3, md: 6 },
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        backgroundColor: "#e6e7eeff",
        borderRadius: 0,
        minHeight: "90vh",
      }}
    >
      {/* Title */}
      <Typography
        variant="h4"
        fontWeight="bold"
        gutterBottom
        textAlign="center"
        sx={{ fontSize: { xs: "1.5rem", sm: "2rem", md: "2.5rem" } }}
      >
        {title}
      </Typography>

      {/* Image Gallery */}
      <Grid
        container
        spacing={2}
        justifyContent="center"
        mb={4}
        sx={{ maxWidth: "1200px", width: "100%" }}
      >
        {imageGallery.map((img, idx) => (
          <Grid item xs={12} sm={6} md={4} key={idx}>
            <Card
              sx={{
                width: "100%",
                borderRadius: 2,
                boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
              }}
            >
              <CardMedia
                component="img"
                height="250"
                image={img || "https://via.placeholder.com/300?text=No+Image"}
                alt={`Product View ${idx + 1}`}
                sx={{ objectFit: "contain" }}
              />
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Price + Category */}
      <Typography
        variant="h5"
        sx={{ mb: 2, fontSize: { xs: "1.2rem", md: "1.5rem" } }}
      >
        ${price}
      </Typography>
      <Typography
        variant="subtitle1"
        color="text.secondary"
        gutterBottom
        textAlign="center"
      >
        Category: {category}
      </Typography>

      {/* Description */}
      <Typography
        variant="body1"
        sx={{
          maxWidth: 800,
          lineHeight: 1.8,
          mb: 4,
          fontSize: { xs: "0.9rem", sm: "1rem" },
          textAlign: "justify",
        }}
      >
        {description}
      </Typography>

      {/* Reviews */}
      <Typography
        variant="h5"
        sx={{
          mb: 2,
          fontSize: { xs: "1.2rem", sm: "1.5rem" },
          textAlign: "center",
        }}
      >
        Customer Reviews
      </Typography>
      <Box sx={{ maxWidth: 1000, width: "100%" }}>
        {reviews.map((review) => (
          <Box
            key={review.id}
            sx={{
              mb: 2,
              p: 2,
              border: "1px solid #ddd",
              borderRadius: 2,
              backgroundColor: "#fafafa",
              boxShadow: "0 2px 6px rgba(0, 0, 0, 0.05)",
            }}
          >
            <Typography variant="subtitle1" fontWeight="bold">
              {review.name}
            </Typography>
            <Typography variant="body2" sx={{ color: "#555" }}>
              ⭐ {review.rating} / 5
            </Typography>
            <Typography variant="body1">{review.comment}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default ProductFullDetails;
