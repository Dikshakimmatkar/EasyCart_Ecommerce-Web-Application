import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  addToCart,
  removeFromCart,
  moveToCart,
  removeFromSaved,
} from "../../redux/actions/cartActions";
import { Box, Typography, Button, Card, CardContent } from "@mui/material";

const SavedForLaterPage = () => {
  const savedItems = useSelector((state) => state.cart.savedItems);
  const dispatch = useDispatch();

  if (savedItems.length === 0) {
    return (
      <Typography variant="h5" align="center" sx={{ mt: 5 }}>
        No items saved for later
      </Typography>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Saved for Later
      </Typography>

      {savedItems.map((item) => (
        <Card key={item.id} sx={{ mb: 2, p: 2 }}>
          <CardContent sx={{ display: "flex", alignItems: "center", gap: 3 }}>
            <img
              src={item.image}
              alt={item.title}
              style={{ width: "100px", height: "120px", objectFit: "contain" }}
            />
            <Box>
              <Typography variant="h6">{item.title}</Typography>
              <Typography>${item.price}</Typography>
              <Box sx={{ mt: 2, display: "flex", gap: 2 }}>
                <Button
                  variant="contained"
                  color="success"
                  onClick={() => dispatch(moveToCart(item))}
                >
                  Move to Cart
                </Button>
                <Button
                  variant="outlined"
                  color="error"
                  onClick={() => dispatch(removeFromSaved(item.id))}
                >
                  Remove
                </Button>
              </Box>
            </Box>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
};

export default SavedForLaterPage;
