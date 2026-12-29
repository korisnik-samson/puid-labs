"use client";

import { usePathname } from "next/navigation";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Toolbar from "@mui/material/Toolbar";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import HelpOutlineIcon from "@mui/icons-material/HelpOutlined";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import AccountMenu from "@/components/AccountMenu";
import BasketButton from "@/components/BasketButton";
import Link from "@/components/Link";

const links = [
    { href: "/", label: "Catalogue" },
    { href: "/about", label: "About" },
];

export default function NavBar() {
    const pathname = usePathname();

    function isActive(href: string) {
        if (href === "/") {
            return pathname === "/" || pathname.startsWith("/books");
        }
        return pathname.startsWith(href);
    }

    return (
        <AppBar position="static" component="header">
            <Toolbar>
                <MenuBookIcon sx={{ mr: 1 }} />
                <Typography
                    variant="h6"
                    component={Link}
                    href="/"
                    sx={{ display: { xs: "none", sm: "block" }, color: "inherit", textDecoration: "none" }}
                >
                    Book Nook
                </Typography>
                <Box sx={{ flexGrow: 1 }} />
                <Box component="nav" aria-label="Main">
                    {links.map((link) => (
                        <Button
                            key={link.href}
                            component={Link}
                            href={link.href}
                            color="inherit"
                            aria-current={isActive(link.href) ? "page" : undefined}
                            sx={{
                                borderRadius: 0,
                                borderBottom: 2,
                                borderColor: isActive(link.href) ? "currentcolor" : "transparent",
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
                            aria-current={isActive("/help") ? "page" : undefined}
                        >
                            <HelpOutlineIcon />
                        </IconButton>
                    </Tooltip>
                    <BasketButton />
                    <AccountMenu />
                </Box>
            </Toolbar>
        </AppBar>
    );
}
