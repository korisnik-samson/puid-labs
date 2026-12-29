"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import Avatar from "@mui/material/Avatar";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Snackbar from "@mui/material/Snackbar";
import Tooltip from "@mui/material/Tooltip";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import HistoryIcon from "@mui/icons-material/History";
import LogoutIcon from "@mui/icons-material/Logout";
import ShoppingBasketIcon from "@mui/icons-material/ShoppingBasket";
import { useAuth } from "@/components/AuthProvider";
import Link from "@/components/Link";
import VisuallyHidden from "@/components/VisuallyHidden";
import { loginHref } from "@/lib/links";
import { accountPages } from "@/lib/navigation";

export default function AccountMenu() {
    const { customer, logOut } = useAuth();
    const pathname = usePathname();
    const [anchor, setAnchor] = useState<HTMLElement | null>(null);
    const [loggedOut, setLoggedOut] = useState(false);

    const open = anchor !== null;
    const onAccountPage = accountPages.includes(pathname);
    const highlight = onAccountPage ? "rgba(255, 255, 255, 0.15)" : undefined;

    function closeMenu() {
        setAnchor(null);
    }

    function handleLogOut() {
        closeMenu();
        logOut();
        setLoggedOut(true);
    }

    const goodbye = (
        <Snackbar
            open={loggedOut}
            autoHideDuration={4000}
            onClose={() => setLoggedOut(false)}
            message="You have logged out."
        />
    );

    if (customer === null) {
        return (
            <React.Fragment>
                <Tooltip title="Log in">
                    <IconButton
                        component={Link}
                        href={onAccountPage ? "/login" : loginHref(pathname)}
                        color="inherit"
                        aria-label="Log in"
                        aria-current={pathname === "/login" ? "page" : undefined}
                        sx={{ ml: 1, bgcolor: highlight }}
                    >
                        <AccountCircleIcon />
                    </IconButton>
                </Tooltip>
                {goodbye}
            </React.Fragment>
        );
    }

    const fullName = `${customer.firstName} ${customer.lastName}`;
    const initials = (customer.firstName.charAt(0) + customer.lastName.charAt(0)).toUpperCase();

    return (
        <React.Fragment>
            <Tooltip title="My account" describeChild>
                <IconButton
                    onClick={(event) => setAnchor(event.currentTarget)}
                    aria-controls={open ? "account-menu" : undefined}
                    aria-haspopup="true"
                    aria-expanded={open ? "true" : undefined}
                    sx={{ ml: 1, p: 0.5, bgcolor: highlight }}
                >
                    <Avatar
                        sx={(theme) => ({
                            width: 32,
                            height: 32,
                            fontSize: 14,
                            bgcolor: "common.white",
                            color: "primary.main",
                            ...theme.applyStyles("dark", { bgcolor: "primary.main", color: "primary.contrastText" }),
                        })}
                    >
                        {initials}
                    </Avatar>
                    <VisuallyHidden>Account menu for {fullName}</VisuallyHidden>
                </IconButton>
            </Tooltip>

            <Menu
                id="account-menu"
                anchorEl={anchor}
                open={open}
                onClose={closeMenu}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                transformOrigin={{ vertical: "top", horizontal: "right" }}
            >
                <MenuItem component={Link} href="/profile" onClick={closeMenu}>
                    <ListItemText primary={fullName} secondary={customer.email} />
                </MenuItem>
                <MenuItem component={Link} href="/basket" onClick={closeMenu}>
                    <ListItemIcon>
                        <ShoppingBasketIcon fontSize="small" />
                    </ListItemIcon>
                    My basket
                </MenuItem>
                <MenuItem component={Link} href="/history" onClick={closeMenu}>
                    <ListItemIcon>
                        <HistoryIcon fontSize="small" />
                    </ListItemIcon>
                    Reservation history
                </MenuItem>
                <Divider />
                <MenuItem onClick={handleLogOut}>
                    <ListItemIcon>
                        <LogoutIcon fontSize="small" />
                    </ListItemIcon>
                    Log out
                </MenuItem>
            </Menu>
            {goodbye}
        </React.Fragment>
    );
}
