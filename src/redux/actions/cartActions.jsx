import { ActionTypes } from "../contants/action-types";

// Add a product to the cart
export const addToCart = (product) => {
  return {
    type: ActionTypes.ADD_TO_CART,
    payload: product,
  };
};

// Remove a product from the cart by ID
export const removeFromCart = (productId) => {
  return {
    type: ActionTypes.REMOVE_FROM_CART,
    payload: productId,
  };
};

// Remove a product from saved items
export const removeFromSaved = (id) => ({
  type: ActionTypes.REMOVE_FROM_SAVED,
  payload: id,
});

// Update quantity of a product in the cart
export const updateCartQuantity = (productId, quantity) => ({
  type: ActionTypes.UPDATE_CART_QUANTITY,
  payload: { productId, quantity },
});

// Clear all items from the cart
export const clearCart = () => ({
  type: ActionTypes.CLEAR_CART,
});

// Save an item for later
export const saveForLater = (item) => ({
  type: ActionTypes.SAVE_FOR_LATER,
  payload: item,
});

// Move an item from saved list back to cart
export const moveToCart = (item) => ({
  type: ActionTypes.MOVE_TO_CART,
  payload: item,
});
