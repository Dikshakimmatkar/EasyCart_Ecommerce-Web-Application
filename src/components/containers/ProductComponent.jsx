import React from "react";
import { useSelector } from "react-redux";
import { Box, Typography, Grid } from "@mui/material";
import ProductCard from "../../components/ProductCard/ProductCard";

// Component to show list of products
const ProductComponent = ({ role, refresh, setRefresh }) => {
  // Get products and filtered products from redux store
  const { filteredProducts, products } = useSelector(
    (state) => state.allProducts
  );

  // If there are filtered products, show them; otherwise, show all products
  const displayProducts =
    filteredProducts.length > 0 ? filteredProducts : products;

  return (
    <Box
      sx={{
        px: 3,
        backgroundColor: "#e6e7eeff",
        fontFamily: "Segoe UI, Tahoma, Geneva, Verdana, sans-serif",
        pb: 6,
      }}
    >
      {/* Grid layout for products */}
      <Grid container spacing={3} justifyContent="center" alignItems="stretch">
        {displayProducts.map((product) => (
          <Grid
            item
            xs={12}
            sm={6}
            md={4}
            lg={3}
            key={product.id}
            sx={{ display: "flex" }}
          >
            <Box sx={{ height: "100%" }}>
              {/* Show each product using ProductCard */}
              <ProductCard
                product={product}
                role={role} // pass role to ProductCard
                refresh={refresh} // refresh state for reloading
                setRefresh={setRefresh}
                sx={{ flexGrow: 1, height: "100%" }} // Make card fill parent height
              />
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default ProductComponent;
