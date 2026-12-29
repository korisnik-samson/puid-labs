"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import ListSubheader from "@mui/material/ListSubheader";
import Snackbar from "@mui/material/Snackbar";
import Typography from "@mui/material/Typography";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import CloseIcon from "@mui/icons-material/Close";
import HelpOutlinedIcon from "@mui/icons-material/HelpOutlined";
import HistoryIcon from "@mui/icons-material/History";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import LoginIcon from "@mui/icons-material/Login";
import LogoutIcon from "@mui/icons-material/Logout";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import PersonAddIcon from "@mui/icons-material/PersonAddAlt1";
import ShoppingBasketIcon from "@mui/icons-material/ShoppingBasket";
import { useAuth } from "@/components/AuthProvider";
import Link from "@/components/Link";
import { loginHref, registerHref } from "@/lib/links";
import { isActive } from "@/lib/navigation";

type Page = {
    href: string;
    label: string;
    icon: React.ReactNode;
};

const shopPages: Page[] = [
    { href: "/", label: "Catalogue", icon: <MenuBookIcon /> },
    { href: "/basket", label: "My basket", icon: <ShoppingBasketIcon /> },
    { href: "/help", label: "Help", icon: <HelpOutlinedIcon /> },
    { href: "/about", label: "About Book Nook", icon: <InfoOutlinedIcon /> },
];

type NavDrawerProps = {
    open: boolean;
    onClose: () => void;
};

export default function NavDrawer({ open, onClose }: NavDrawerProps) {
    const pathname = usePathname();
    const { customer, logOut } = useAuth();
    const [loggedOut, setLoggedOut] = useState(false);

    const accountPages: Page[] = customer
        ? [
              { href: "/profile", label: "My account", icon: <AccountCircleIcon /> },
              { href: "/history", label: "Reservation history", icon: <HistoryIcon /> },
          ]
        : [
              { href: loginHref(pathname), label: "Log in", icon: <LoginIcon /> },
              { href: registerHref(pathname), label: "Create an account", icon: <PersonAddIcon /> },
          ];

    function handleLogOut() {
        onClose();
        logOut();
        setLoggedOut(true);
    }

    function pageLink(page: Page) {
        const current = isActive(pathname, page.href.split("?")[0]);
        return (
            <ListItem key={page.href} disablePadding>
                <ListItemButton
                    component={Link}
                    href={page.href}
                    selected={current}
                    aria-current={current ? "page" : undefined}
                    onClick={onClose}
                >
                    <ListItemIcon>{page.icon}</ListItemIcon>
                    <ListItemText primary={page.label} />
                </ListItemButton>
            </ListItem>
        );
    }

    return (
        <React.Fragment>
            <Drawer open={open} onClose={onClose} slotProps={{ paper: { "aria-label": "Menu" } }}>
                <Box component="nav" aria-label="Menu" sx={{ width: 280 }}>
                    <Box sx={{ display: "flex", alignItems: "center", px: 2, py: 1 }}>
                        <Typography variant="h6" component="p" sx={{ flexGrow: 1 }}>
                            Book Nook
                        </Typography>
                        <IconButton aria-label="Close the menu" onClick={onClose} edge="end">
                            <CloseIcon />
                        </IconButton>
                    </Box>
                    <Divider />

                    <List>{shopPages.map(pageLink)}</List>
                    <Divider />

                    <List
                        subheader={
                            <ListSubheader>
                                {customer ? `${customer.firstName} ${customer.lastName}` : "Your account"}
                            </ListSubheader>
                        }
                    >
                        {accountPages.map(pageLink)}
                        {customer && (
                            <ListItem disablePadding>
                                <ListItemButton onClick={handleLogOut}>
                                    <ListItemIcon>
                                        <LogoutIcon />
                                    </ListItemIcon>
                                    <ListItemText primary="Log out" />
                                </ListItemButton>
                            </ListItem>
                        )}
                    </List>
                </Box>
            </Drawer>
            <Snackbar
                open={loggedOut}
                autoHideDuration={4000}
                onClose={() => setLoggedOut(false)}
                message="You have logged out."
            />
        </React.Fragment>
    );
}
