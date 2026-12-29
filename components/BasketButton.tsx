"use client";

import { usePathname } from "next/navigation";
import Badge from "@mui/material/Badge";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import ShoppingBasketIcon from "@mui/icons-material/ShoppingBasket";
import { useBasket } from "@/components/BasketProvider";
import Link from "@/components/Link";
import { countCopies } from "@/lib/basket";

export default function BasketButton() {
    const { items } = useBasket();
    const pathname = usePathname();
    const copies = countCopies(items);
    const onBasketPage = pathname === "/basket";

    return (
        <Tooltip title="My basket">
            <IconButton
                component={Link}
                href="/basket"
                color="inherit"
                aria-label={copies === 1 ? "My basket, 1 book" : `My basket, ${copies} books`}
                aria-current={onBasketPage ? "page" : undefined}
                sx={{ ml: 1, bgcolor: onBasketPage ? "rgba(255, 255, 255, 0.15)" : undefined }}
            >
                <Badge badgeContent={copies} color="secondary">
                    <ShoppingBasketIcon />
                </Badge>
            </IconButton>
        </Tooltip>
    );
}
