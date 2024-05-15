import { MouseEvent, useState } from "react";
import { AppBar, Toolbar, Button, Menu, MenuItem } from "@mui/material";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";

import Logo from "../assets/img/logo.png";

const Navbar = () => {
  const [anchorEl1, setAnchorEl1] =
    useState<MouseEvent<HTMLButtonElement>>(null);
  const [anchorEl2, setAnchorEl2] =
    useState<MouseEvent<HTMLButtonElement>>(null);

  const handleMenu1Click = (event: MouseEvent<HTMLButtonElement>) => {
    setAnchorEl1(event.currentTarget);
  };

  const handleMenu2Click = (event: MouseEvent<HTMLButtonElement>) => {
    setAnchorEl2(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl1(null);
    setAnchorEl2(null);
  };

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
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
