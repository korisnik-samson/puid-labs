"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Toolbar from "@mui/material/Toolbar";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import HelpOutlineIcon from "@mui/icons-material/HelpOutlined";
import MenuIcon from "@mui/icons-material/Menu";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import AccountMenu from "@/components/AccountMenu";
import AppearanceMenu from "@/components/AppearanceMenu";
import BasketButton from "@/components/BasketButton";
import Link from "@/components/Link";
import NavDrawer from "@/components/NavDrawer";
import { isActive } from "@/lib/navigation";

const links = [
    { href: "/", label: "Catalogue" },
    { href: "/about", label: "About" },
];

export default function NavBar() {
    const pathname = usePathname();
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <React.Fragment>
            <AppBar position="static" component="header">
                <Toolbar>
                    <IconButton
                        edge="start"
                        color="inherit"
                        aria-label="Open the menu"
                        aria-haspopup="true"
                        aria-expanded={menuOpen ? "true" : undefined}
                        onClick={() => setMenuOpen(true)}
                        sx={{ mr: 1, display: { sm: "none" } }}
                    >
                        <MenuIcon />
                    </IconButton>
                    <MenuBookIcon sx={{ mr: 1 }} />
                    <Typography
                        variant="h6"
                        component={Link}
                        href="/"
                        sx={{ color: "inherit", textDecoration: "none" }}
                    >
                        Book Nook
                    </Typography>
                    <Box sx={{ flexGrow: 1 }} />
                    <Box component="nav" aria-label="Main" sx={{ display: { xs: "none", sm: "flex" }, alignItems: "center" }}>
                        {links.map((link) => (
                            <Button
                                key={link.href}
                                component={Link}
                                href={link.href}
                                color="inherit"
                                aria-current={isActive(pathname, link.href) ? "page" : undefined}
                                sx={{
                                    borderRadius: 0,
                                    borderBottom: 2,
                                    borderColor: isActive(pathname, link.href) ? "currentcolor" : "transparent",
                                }}
                            >
                                {link.label}
                            </Button>
                        ))}
                        <Tooltip title="Help">
                            <IconButton
                                component={Link}
                                href="/help"
                                color="inherit"
                                aria-label="Help"
                                aria-current={isActive(pathname, "/help") ? "page" : undefined}
                            >
                                <HelpOutlineIcon />
                            </IconButton>
                        </Tooltip>
                        <BasketButton />
                        <AccountMenu />
                    </Box>
                    <AppearanceMenu />
                </Toolbar>
            </AppBar>
            <NavDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
        </React.Fragment>
    );
}
