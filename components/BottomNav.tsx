"use client";

import React from "react";
import { usePathname } from "next/navigation";
import Badge from "@mui/material/Badge";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";
import Paper from "@mui/material/Paper";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import ShoppingBasketIcon from "@mui/icons-material/ShoppingBasket";
import { useAuth } from "@/components/AuthProvider";
import { useBasket } from "@/components/BasketProvider";
import Link from "@/components/Link";
import VisuallyHidden from "@/components/VisuallyHidden";
import { countCopies } from "@/lib/basket";
import { loginHref } from "@/lib/links";
import { bottomNavValue } from "@/lib/navigation";

export default function BottomNav() {
    const pathname = usePathname();
    const { customer } = useAuth();
    const { items } = useBasket();
    const copies = countCopies(items);
    const current = bottomNavValue(pathname);

    return (
        <Paper
            component="nav"
            aria-label="Main"
            elevation={3}
            sx={{
                display: { xs: "block", sm: "none" },
                position: "fixed",
                left: 0,
                right: 0,
                bottom: 0,
                zIndex: "appBar",
            }}
        >
            <BottomNavigation showLabels value={current}>
                <BottomNavigationAction
                    value="catalogue"
                    label="Catalogue"
                    icon={<MenuBookIcon />}
                    component={Link}
                    href="/"
                    aria-current={current === "catalogue" ? "page" : undefined}
                />
                <BottomNavigationAction
                    value="basket"
                    label={
                        <React.Fragment>
                            Basket
                            <VisuallyHidden>{copies === 1 ? "1 book" : `${copies} books`}</VisuallyHidden>
                        </React.Fragment>
                    }
                    icon={
                        <Badge badgeContent={copies} color="secondary">
                            <ShoppingBasketIcon />
                        </Badge>
                    }
                    component={Link}
                    href="/basket"
                    aria-current={current === "basket" ? "page" : undefined}
                />
                <BottomNavigationAction
                    value="account"
                    label={customer ? "Account" : "Log in"}
                    icon={<AccountCircleIcon />}
                    component={Link}
                    href={customer ? "/profile" : loginHref(pathname)}
                    aria-current={current === "account" ? "page" : undefined}
                />
            </BottomNavigation>
        </Paper>
    );
}
