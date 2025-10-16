import { Switch, switchClasses } from "@mui/material";
import { ActionTypes } from "../contants/action-types";

// Initial state for products
const initialstate = {
  products: [], // All products
  filteredProducts: [], // Products after filter/search/sort
  searchTerm: "", // Search input
  filters: {
    // Filter options
    category: "",
    priceRange: "",
    rating: "",
  },
  sortBy: "default", // Sorting option
};

// Reducer to handle product list, filters, search, and sort
export const productReducer = (state = initialstate, { type, payload }) => {
  switch (type) {
    case ActionTypes.SET_PRODUCTS: // Set all products
      return {
        ...state,
        products: payload,
        filteredProducts: payload,
      };

    case ActionTypes.APPLY_FILTER: {
      // Apply filters
      const { filters } = payload;
      let filtered = [...state.products];

      if (filters.category) {
        filtered = filtered.filter(
          (product) => product.category === filters.category
        );
      }

      if (filters.priceRange) {
        const [min, max] = filters.priceRange.split("-").map(Number);
        filtered = filtered.filter(
          (product) => product.price >= min && product.price <= max
        );
      }

      if (filters.rating) {
        filtered = filtered.filter(
          (product) => product.rating?.rate >= Number(filters.rating)
        );
      }

      return { ...state, filters, filteredProducts: filtered };
    }

    case ActionTypes.SORT_PRODUCTS: {
      // Sort products
      const { sortBy } = payload;
      let sorted = [...state.filteredProducts];

      switch (sortBy) {
        case "price-low":
          sorted.sort((a, b) => a.price - b.price);
          break;
        case "price-high":
          sorted.sort((a, b) => b.price - a.price);
          break;
        case "name":
          sorted.sort((a, b) => a.title.localeCompare(b.title));
          break;
        case "rating":
          sorted.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
          break;
        default:
          break;
      }

      return { ...state, sortBy, filteredProducts: sorted };
    }

    case ActionTypes.SEARCH_PRODUCTS: {
      // Search products
      const { searchTerm } = payload;
      const filtered = state.products.filter(
        (product) =>
          product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
      return { ...state, searchTerm, filteredProducts: filtered };
    }

    default:
      return state;
  }
};

// Reducer for single product selection
export const selectedProductReducer = (state = {}, { type, payload }) => {
  switch (type) {
    case ActionTypes.SELECTED_PRODUCT: // Select a product
      return { ...state, ...payload };
    case ActionTypes.REMOVE_SELECTED_PRODUCT: // Remove selected product
      return {};
    default:
      return state;
  }
};
