import { MouseEvent, useEffect, useState } from "react";
import { AppBar, Toolbar, Button, Menu, MenuItem, Box, IconButton, Link } from "@mui/material";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";

import Logo from "../assets/img/logo.png";
import { isAuthenticated } from "../utils/auth";

const Navbar = () => {
  const [isAuth, setisAuth] = useState(false);
  const [anchorEl1, setAnchorEl1] =
    useState<MouseEvent<HTMLButtonElement>>(null);
  const [anchorEl2, setAnchorEl2] =
    useState<MouseEvent<HTMLButtonElement>>(null);
  const [authAnchorEl, setAuthAnchorEl] =
    useState<MouseEvent<HTMLButtonElement>>(null);



  const handleMenu1Click = (event: MouseEvent<HTMLButtonElement>) => {
    setAnchorEl1(event.currentTarget);
  };

  const handleMenu2Click = (event: MouseEvent<HTMLButtonElement>) => {
    setAnchorEl2(event.currentTarget);
  };

  const handleAuthClick = (event) => {
    setAuthAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl1(null);
    setAnchorEl2(null);
    setAuthAnchorEl(null);
  };

  const handleLogout = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/auth/logout`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("NM_token")}`, 
        },
      });

      if (response.ok) {
        console.log("Logout successful");
        localStorage.removeItem("NM_token");
        window.location.href = "/";

      } else {
        console.error("Logout failed");
      }
    } catch (error) {
      console.error("Error during logout:", error);
    }
  };

  useEffect(() => {
    setisAuth(isAuthenticated());
  }, []);

  return (
    <AppBar position="static">
      <Toolbar>
        <div style={{ marginRight: "10px" }}>
          <img
            src={Logo}
            alt="Logo"
            style={{ height: "40px", width: "auto" }}
          />
        </div>
        <Button color="inherit">
          <a href="/" style={{ textDecoration: "none", color: "white" }}>
            Home
          </a>
        </Button>
        <div>
          <Button color="inherit" onClick={handleMenu1Click}>
            Notes
            <ArrowDropDownIcon />
          </Button>
          <Menu
            anchorEl={anchorEl1}
            open={Boolean(anchorEl1)}
            onClose={handleClose}
            onClick={handleClose}
          >
            <MenuItem>
              <a
                href="/notes/create"
                style={{ textDecoration: "none", color: "black" }}
              >
                New Note
              </a>
            </MenuItem>
            <MenuItem>
              <a
                href="/notes"
                style={{ textDecoration: "none", color: "black" }}
              >
                Show Notes
              </a>
            </MenuItem>
          </Menu>
        </div>
        <div>
          <Button color="inherit" onClick={handleMenu2Click}>
            Tags
            <ArrowDropDownIcon />
          </Button>
          <Menu
            anchorEl={anchorEl2}
            open={Boolean(anchorEl2)}
            onClose={handleClose}
            onClick={handleClose}
          >
            <MenuItem>
              <a
                href="/tags/create"
                style={{ textDecoration: "none", color: "black" }}
              >
                New Tag
              </a>
            </MenuItem>
            <MenuItem>
              <a
                href="/tags"
                style={{ textDecoration: "none", color: "black" }}
              >
                Show Tags
              </a>
            </MenuItem>
          </Menu>
        </div>

        <Box sx={{ marginLeft: "auto" }}>
          <IconButton color="inherit" onClick={handleAuthClick}>
            <AccountCircleIcon /> {isAuth && <ArrowDropDownIcon />}
          </IconButton>
          <Menu
            anchorEl={authAnchorEl}
            open={Boolean(authAnchorEl)}
            onClose={handleClose}
            onClick={handleClose}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "right",
            }}
            transformOrigin={{
              vertical: "top",
              horizontal: "right",
            }}
          >
            {isAuth ? (
              <MenuItem onClick={handleLogout}>Logout</MenuItem>
            ) : (
              [
                <MenuItem
                  key="login"
                >
                  <Link
                    href="/login"
                    underline="none"
                    color="black"
                  >
                    Login
                  </Link>
                </MenuItem>,
                <MenuItem
                  key="register"
                >
                  <Link
                    href="/register"
                    underline="none"
                    color="black"
                  >
                    Register
                  </Link>
                </MenuItem>,
              ]
            )}
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
