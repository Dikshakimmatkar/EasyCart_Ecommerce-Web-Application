import { combineReducers } from "redux";
import { productReducer, selectedProductReducer } from "./productReducer";
import { cartReducer } from "./cartReducer";

// Combine all reducers into a single root reducer
const reducers = combineReducers({
  allProducts: productReducer, // Handles product list
  selectedProduct: selectedProductReducer, // Handles single product details
  cart: cartReducer, // Handles cart and saved items
});

export default reducers;
