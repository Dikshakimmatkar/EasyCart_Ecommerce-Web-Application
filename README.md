# 🛒 Amazon-like E-commerce Website

A modern, responsive e-commerce website built with React, Redux, and Material-UI that mimics Amazon's core functionality.

## ✨ Features

### 🏪 Product Management
- **Product List**: Grid layout with responsive design
- **Product Details**: Individual product view with add to cart
- **Product Full Details**: Extended information with reviews and image gallery
- **Search & Filter**: Advanced search with category, price, and rating filters
- **Sorting**: Multiple sorting options (price, name, rating)

### 🛍️ Shopping Cart
- **Add/Remove Items**: Easy cart management
- **Quantity Control**: Adjust product quantities
- **Save for Later**: Save items for future purchase
- **Cart Persistence**: Local storage for cart items
- **Real-time Updates**: Live cart count in header

### 🔍 Advanced Features
- **Search Functionality**: Real-time search with debouncing
- **Category Filtering**: Filter by product categories
- **Price Range Filtering**: Filter by price ranges
- **Rating Filtering**: Filter by minimum rating
- **Responsive Design**: Mobile-first approach

### 🎨 Modern UI/UX
- **Material-UI Components**: Professional design system
- **Hover Effects**: Smooth animations and transitions
- **Rating Display**: Star ratings with review counts
- **Product Cards**: Enhanced product presentation
- **Responsive Layout**: Works on all device sizes

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd redux/cart
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Login/
│   │   └── login.jsx          # Login page component
│   ├── ProductCard/
│   │   └── ProductCard.jsx    # Enhanced product card
│   └── SearchAndFilter/
│       └── SearchAndFilter.jsx # Search and filter component
├── containers/
│   ├── Header.jsx             # Navigation header
│   ├── ProductList.jsx        # Main product listing page
│   ├── ProductComponent.jsx   # Product grid component
│   ├── ProductDetails.jsx     # Individual product view
│   ├── ProductFullDetails.jsx # Extended product information
│   └── CartPage.jsx           # Shopping cart page
├── pages/
│   ├── CheckoutPage.jsx       # Checkout process
│   ├── PaymentPage.jsx        # Payment handling
│   └── SavedForLaterPage.jsx  # Saved items page
├── redux/
│   ├── actions/
│   │   ├── cartActions.jsx    # Cart-related actions
│   │   └── productActions.jsx # Product-related actions
│   ├── constants/
│   │   └── action-types.jsx   # Redux action types
│   ├── reducers/
│   │   ├── cartReducer.jsx    # Cart state management
│   │   ├── productReducer.jsx # Product state management
│   │   └── index.jsx          # Root reducer
│   └── store.jsx              # Redux store configuration
└── App.jsx                    # Main application component
```

## 🔧 Redux Architecture

### Store Structure
```javascript
{
  allProducts: {
    products: [],           // All products from API
    filteredProducts: [],   // Filtered/search results
    searchTerm: "",         // Current search term
    filters: {              // Applied filters
      category: "",
      priceRange: "",
      rating: ""
    },
    sortBy: "default"       // Current sort method
  },
  selectedProduct: {},      // Currently selected product
  cart: {
    cartItems: [],          // Items in cart
    savedItems: []          // Saved for later items
  }
}
```

### Key Actions
- `SET_PRODUCTS`: Load products from API
- `SELECTED_PRODUCT`: Set selected product
- `ADD_TO_CART`: Add item to cart
- `REMOVE_FROM_CART`: Remove item from cart
- `APPLY_FILTER`: Apply product filters
- `SORT_PRODUCTS`: Sort products
- `SEARCH_PRODUCTS`: Search products

## 🎯 Key Features Implementation

### Search & Filter System
- **Debounced Search**: 500ms delay for optimal performance
- **Multi-filter Support**: Category, price range, and rating filters
- **Real-time Updates**: Instant filter results
- **Filter Persistence**: Maintains filter state

### Product Management
- **API Integration**: Uses FakeStore API for product data
- **Image Handling**: Fallback images for missing product images
- **Rating System**: Displays star ratings with review counts
- **Responsive Grid**: Adapts to different screen sizes

### Cart Functionality
- **Local Storage**: Persists cart data across sessions
- **Quantity Management**: Adjust product quantities
- **Save for Later**: Move items between cart and saved
- **Real-time Updates**: Live cart count and updates

## 🎨 UI Components

### ProductCard
- **Enhanced Design**: Modern card layout with hover effects
- **Rating Display**: Star ratings with review counts
- **Action Buttons**: View details and add to cart
- **Favorite Button**: Heart icon for wishlist (placeholder)

### SearchAndFilter
- **Search Bar**: Real-time product search
- **Filter Dropdowns**: Category, price, and rating filters
- **Sort Options**: Multiple sorting methods
- **Active Filters**: Visual representation of applied filters

### Header
- **Brand Logo**: Flipkart branding
- **Cart Icon**: Badge showing cart item count
- **User Menu**: Profile dropdown with navigation options

## 📱 Responsive Design

- **Mobile First**: Designed for mobile devices first
- **Breakpoints**: xs, sm, md, lg, xl support
- **Flexible Grid**: Adapts to different screen sizes
- **Touch Friendly**: Optimized for touch interactions

## 🔮 Future Enhancements

- [ ] User authentication and profiles
- [ ] Wishlist functionality
- [ ] Product reviews and ratings
- [ ] Advanced payment integration
- [ ] Order tracking
- [ ] Product recommendations
- [ ] Multi-language support
- [ ] Dark mode theme

## 🛠️ Technologies Used

- **Frontend**: React 18
- **State Management**: Redux
- **UI Framework**: Material-UI (MUI)
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Styling**: Emotion (CSS-in-JS)
- **Icons**: Material Icons

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📞 Support

For support and questions, please open an issue in the repository.

---

**Happy Shopping! 🛒✨**
