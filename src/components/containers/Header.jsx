import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  Avatar,
  Menu,
  MenuItem,
  ListItemIcon,
  Divider,
  IconButton,
  Typography,
  Tooltip,
  Box,
  Badge,
  Container,
  InputBase,
  alpha,
} from "@mui/material";
import PersonAdd from "@mui/icons-material/PersonAdd";
import Settings from "@mui/icons-material/Settings";
import Logout from "@mui/icons-material/Logout";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import SearchIcon from "@mui/icons-material/Search";
import StorefrontIcon from "@mui/icons-material/Storefront";

const Header = () => {
  //  State for profile menu anchor (used for opening/closing dropdown menu)
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  //  Get cart items count from Redux store
  const cartItems = useSelector((state) => state.cart.cartItems);

  //  Hook for navigation
  const navigate = useNavigate();
  //  Open profile dropdown menu
  const handleClick = (event) => setAnchorEl(event.currentTarget);

  //  Close profile dropdown menu
  const handleClose = () => setAnchorEl(null);

  return (
    <Box
      sx={{
        position: "fixed", // stays on top while scrolling
        width: "100%",
        height: "10vh",
        background: "#4e4cc2ff", // header background color
        color: "#333",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        zIndex: 1000, // ensures it stays above other components
        display: "flex",
        alignItems: "center",
        boxShadow: "0 4px 10px rgba(0,0,0,0.15)", // subtle shadow effect
      }}
    >
      <Container
        sx={{
          display: "flex",
          justifyContent: "space-between", // space between logo, search, and right section
          alignItems: "center",
        }}
      >
        {/* Brand Logo */}
        <Box
          onClick={() => navigate("/")}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            cursor: "pointer",
          }}
        >
          <StorefrontIcon sx={{ color: "#ffffffff", fontSize: "2rem" }} />
          <Typography
            variant="h5"
            sx={{
              color: "#ffffffff",
              fontWeight: "bold",
              fontSize: { xs: "1.4rem", sm: "2rem" },
              letterSpacing: "1px",
            }}
          >
            EasyCart
          </Typography>
        </Box>

        {/* Search Bar */}
        <Box
          sx={{
            display: "flex", // only visible on tablet/desktop
            alignItems: "center",
            flex: 1,
            mx: 3,
            backgroundColor: alpha("#ffffffff", 0.15),
            "&:hover": {
              backgroundColor: alpha("#ffffffff", 0.25),
            },
            borderRadius: "20px",
            px: 2,
          }}
        >
          <SearchIcon sx={{ color: "#ffffffff", mr: 1 }} />
          <InputBase
            placeholder="Search products..."
            sx={{ color: "#ffffffff", flex: 1 }}
          />
        </Box>

        {/* Right Section (Cart + Profile) */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: { xs: 1, sm: 2 }, // smaller gap on mobile
            flexShrink: 0,
          }}
        >
          {/* Cart */}
          <Tooltip title="Go to Cart">
            <IconButton
              color="inherit"
              onClick={() => navigate("/cart")}
              sx={{
                p: { xs: 0.5, sm: 1 }, // smaller padding on small screens
              }}
            >
              <Badge
                badgeContent={cartItems.length}
                color="error"
                sx={{
                  "& .MuiBadge-badge": {
                    fontSize: { xs: "0.6rem", sm: "0.75rem" }, // smaller badge text on mobile
                  },
                }}
              >
                <ShoppingCartIcon
                  sx={{ color: "#fff", fontSize: { xs: 20, sm: 24 } }}
                />
              </Badge>
            </IconButton>
          </Tooltip>

          {/*  Profile Avatar (Dropdown menu trigger) */}
          <Tooltip title="Account settings">
            <IconButton
              onClick={handleClick}
              size="small"
              sx={{
                ml: { xs: 0.5, sm: 1 },
                p: { xs: 0.5, sm: 0.7 },
              }}
              aria-controls={open ? "account-menu" : undefined}
              aria-haspopup="true"
              aria-expanded={open ? "true" : undefined}
            >
              {/* Avatar with static "M" (can be dynamic later with username) */}
              <Avatar
                sx={{
                  width: { xs: 30, sm: 36 },
                  height: { xs: 30, sm: 36 },
                  bgcolor: "#ff9800",
                  fontSize: { xs: "0.9rem", sm: "1rem" },
                }}
              >
                M
              </Avatar>
            </IconButton>
          </Tooltip>
        </Box>

        {/* Dropdown Menu */}
        <Menu
          anchorEl={anchorEl}
          id="account-menu"
          open={open}
          onClose={handleClose}
          onClick={handleClose}
          PaperProps={{
            elevation: 3,
            sx: {
              borderRadius: "12px",
              mt: 1.5,
              minWidth: 200,
              "& .MuiMenuItem-root:hover": {
                backgroundColor: alpha("#1976d2", 0.1),
              },
            },
          }}
          transformOrigin={{ horizontal: "right", vertical: "top" }}
          anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        >
          {/* Menu Options */}
          <MenuItem
            onClick={() => {
              navigate("/profile"); // ✅ go to profile page
              handleClose(); // close menu
            }}
          >
            <Avatar /> Profile
          </MenuItem>
          <MenuItem>
            <Avatar /> My account
          </MenuItem>
          <Divider />
          <MenuItem>
            <ListItemIcon>
              <PersonAdd fontSize="small" />
            </ListItemIcon>
            Add another account
          </MenuItem>
          <MenuItem>
            <ListItemIcon>
              <Settings fontSize="small" />
            </ListItemIcon>
            Settings
          </MenuItem>
          <MenuItem
            onClick={() => {
              navigate("/"); // navigate to home on logout
              handleClose(); // close menu
            }}
          >
            <ListItemIcon>
              <Logout fontSize="small" />
            </ListItemIcon>
            Logout
          </MenuItem>
        </Menu>
      </Container>
    </Box>
  );
};

export default Header;
