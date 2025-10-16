import React from "react";
import { Link } from "react-router-dom";
import {
  Box,
  Typography,
  Button,
  Tooltip,
  Grid,
  Container,
  useMediaQuery,
} from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../redux/actions/cartActions";
import api from "../../axios";
import { useTheme } from "@mui/material/styles";

const ProductCard = ({ product, role, refresh, setRefresh }) => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.cartItems);

  const theme = useTheme();
  const isSmall = useMediaQuery(theme.breakpoints.down("sm"));

  if (!product) return null;

  const { id, title, image, category, description, price, rating } = product;
  const isInCart = cartItems.some((item) => item.id === id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(addToCart(product));
  };

  const handleDelete = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await api.delete(`/api/products/${id}`);
      setRefresh(!refresh);
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    const newTitle = window.prompt("Enter new product title:", title);
    const newPrice = parseFloat(
      window.prompt("Enter new product price:", price)
    );
    if (!newTitle || isNaN(newPrice)) return;
    try {
      await api.put(`/api/products/${id}`, {
        ...product,
        title: newTitle,
        price: newPrice,
      });
      setRefresh(!refresh);
    } catch (err) {
      console.error("Update error:", err);
    }
  };

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);

  return (
    <Container
      sx={{
        width: { xs: "100%", sm: 300, md: 350, lg: 400 },
        height: { xs: "auto", md: 500 },
        borderRadius: 2,
        boxShadow: 3,
        backgroundColor: "#fff",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        textAlign: "center",
        alignItems: "center",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        mt: 3,
        "&:hover": {
          transform: "translateY(-5px)",
          boxShadow: 6,
        },
        p: 2,
      }}
    >
      {/* Image */}
      <Box
        component="img"
        src={image || "https://via.placeholder.com/200x200?text=No+Image"}
        alt={title}
        sx={{
          width: "100%",
          height: { xs: 180, sm: 200 },
          objectFit: "contain",
          backgroundColor: "#f9f9f9",
          borderRadius: 1,
          mb: 1,
        }}
      />

      {/* Product Info */}
      <Box sx={{ flexGrow: 1 }}>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            mb: 0.5,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            fontSize: { xs: "1rem", sm: "1.1rem" },
          }}
        >
          {title}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mb: 0.5,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {category}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mb: 1,
            height: { xs: "auto", sm: "2.4em" },
            overflow: "hidden",
            textOverflow: "ellipsis",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
          }}
        >
          {description}
        </Typography>

        <Typography
          variant="h6"
          sx={{
            fontWeight: "bold",
            color: "#2e7d32",
            mb: 0.5,
            fontSize: { xs: "1rem", sm: "1.1rem" },
          }}
        >
          {formatPrice(price)}
        </Typography>

        <Typography variant="body2" color="text.secondary">
          ⭐ {rating || "No rating"}
        </Typography>
      </Box>

      {/* Buttons */}
      <Grid container spacing={1} mt={1} mb={2}>
        <Grid item xs={6} >
          <Button
            component={Link}
            to={`/products/${id}/details`}
            variant="outlined"
            fullWidth
            sx={{ height: 36, fontSize: { xs: "0.75rem", sm: "0.85rem" } }}
          >
            View Details
          </Button>
        </Grid>

        <Grid item xs={6}>
          <Tooltip title={isInCart ? "Already in cart" : "Add to cart"}>
            <span style={{ width: "100%" }}>
              <Button
                variant="contained"
                startIcon={<ShoppingCartIcon />}
                onClick={handleAddToCart}
                disabled={isInCart}
                fullWidth
                sx={{ height: 36, fontSize: { xs: "0.75rem", sm: "0.85rem" } }}
              >
                {isInCart ? "In Cart" : "Add"}
              </Button>
            </span>
          </Tooltip>
        </Grid>

        {role === "ROLE_ADMIN" && (
          <>
            <Grid item xs={6}>
              <Button
                variant="outlined"
                color="secondary"
                onClick={handleUpdate}
                fullWidth
                sx={{ height: 36, fontSize: { xs: "0.75rem", sm: "0.85rem" } }}
              >
                Update
              </Button>
            </Grid>
            <Grid item xs={6}>
              <Button
                variant="outlined"
                color="error"
                onClick={handleDelete}
                fullWidth
                sx={{ height: 36, fontSize: { xs: "0.75rem", sm: "0.85rem" } }}
              >
                Delete
              </Button>
            </Grid>
          </>
        )}
      </Grid>
    </Container>
  );
};

export default ProductCard;
