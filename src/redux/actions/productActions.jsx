import { ActionTypes } from "../contants/action-types";

export const setProducts = (products) => {
  return {
    type: ActionTypes.SET_PRODUCTS,
    payload: products,
  };
};

export const selectedProduct = (product) => {
  return {
    type: ActionTypes.SELECTED_PRODUCT,
    payload: product,
  };
};

export const removeSelectedProduct = () => {
  return {
    type: ActionTypes.REMOVE_SELECTED_PRODUCT,
  };
};

export const applyFilter = (filters) => {
  return {
    type: ActionTypes.APPLY_FILTER,
    payload: filters,
  };
};

export const sortProducts = (sortBy) => {
  return {
    type: ActionTypes.SORT_PRODUCTS,
    payload: sortBy,
  };
};

export const searchProducts = (searchTerm) => {
  return {
    type: ActionTypes.SEARCH_PRODUCTS,
    payload: searchTerm,
  };
};
