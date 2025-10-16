import { ActionTypes } from "../contants/action-types";

// Initial state with cart and saved items from localStorage
const initialState = {
  cartItems: JSON.parse(localStorage.getItem("cartItems")) || [],
  savedItems: JSON.parse(localStorage.getItem("savedItems")) || [],
};

// Reducer to handle cart actions
export const cartReducer = (state = initialState, action) => {
  switch (action.type) {
    // Add item to cart
    case ActionTypes.ADD_TO_CART: {
      const updatedCart = [...state.cartItems, action.payload];
      localStorage.setItem("cartItems", JSON.stringify(updatedCart));
      return { ...state, cartItems: updatedCart };
    }

    // Remove item from cart
    case ActionTypes.REMOVE_FROM_CART: {
      const updatedCart = state.cartItems.filter(
        (item) => item.id !== action.payload
      );
      localStorage.setItem("cartItems", JSON.stringify(updatedCart));
      return { ...state, cartItems: updatedCart };
    }

    // Save item for later (remove from cart, add to saved)
    case ActionTypes.SAVE_FOR_LATER:
      return {
        ...state,
        cartItems: state.cartItems.filter(
          (item) => item.id !== action.payload.id
        ),
        savedItems: [...state.savedItems, action.payload],
      };

    // Move saved item back to cart
    case ActionTypes.MOVE_TO_CART:
      return {
        ...state,
        cartItems: [...state.cartItems, action.payload],
        savedItems: state.savedItems.filter(
          (item) => item.id !== action.payload.id
        ),
      };

    // Remove item from saved list
    case ActionTypes.REMOVE_FROM_SAVED:
      return {
        ...state,
        savedItems: state.savedItems.filter(
          (item) => item.id !== action.payload
        ),
      };

    // Default state
    default:
      return state;
  }
};
