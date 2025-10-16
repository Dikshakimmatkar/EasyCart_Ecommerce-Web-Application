import "./App.css";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import Header from "./components/containers/Header";
import ProductList from "./components/containers/productList";
import "semantic-ui-css/semantic.min.css";
import Login from "./components/Login/login";
import { Box } from "@mui/material";
import { Provider } from "react-redux";
import store from "./redux/store";
import ProductFullDetails from "./components/containers/ProductFullDetails";
import CartPage from "./components/containers/CartPage";
import CheckoutPage from "./components/pages/CheckoutPage";
import PaymentPage from "./components/pages/PaymentPage";
import SavedForLaterPage from "./components/pages/SavedForLaterPage";
import Register from "./components/register/Register";
import AddProduct from "./components/AddProduct";
import ChangeAddressPage from "./components/pages/ChangeAddressPage";
import ProfilePage from "./components/pages/ProfilePage";
import EditProfilePage from "./components/pages/EditProfilePage";

// This helper component handles routes + conditional UI
const Layout = () => {
  const location = useLocation();
  const hideHeaderRoutes = ["/", "/register"]; // routes where header is hidden
  const isHeaderHidden = hideHeaderRoutes.includes(location.pathname);
  
  return (
    <>
     
      {!isHeaderHidden && <Header />}
      
      <Routes>
        <Route path="/" element={<Login />} />
         <Route path="/register" element={<Register />} />
        <Route path="/products" element={<ProductList />} />
        <Route
          path="/products/:productId/details"
          element={<ProductFullDetails />}
        />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/change-address" element={<ChangeAddressPage />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/saved" element={<SavedForLaterPage />} />
        <Route path="/add-product" element={<AddProduct />} /> 
        <Route path="/profile" element={<ProfilePage />} />
       <Route path="/edit-profile" element={<EditProfilePage />} />
      </Routes>
    </>
  );
};

function App() {
  return (
    <Provider store={store}>
      <Box
        sx={{
          minHeight: "100vh",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          overflow: "hidden",
        }}
      >
        <Router>
          <Layout />
        </Router>
      </Box>
    </Provider>
  );
}

export default App;
