"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import MuiLink from "@mui/material/Link";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Paper from "@mui/material/Paper";
import Rating from "@mui/material/Rating";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import AddIcon from "@mui/icons-material/Add";
import BlockIcon from "@mui/icons-material/Block";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import RateReviewIcon from "@mui/icons-material/RateReview";
import RemoveIcon from "@mui/icons-material/Remove";
import { useBasket } from "@/components/BasketProvider";
import Link from "@/components/Link";
import StatusChip from "@/components/StatusChip";
import { getBookById } from "@/data/books";
import { canChange, canDelete, canRate, type BasketItem } from "@/lib/basket";
import { formatDate, formatPrice } from "@/lib/format";

type MenuPlace = { mouse: { top: number; left: number } } | { button: HTMLElement };

const ratingWords: Record<number, string> = {
    1: "Poor",
    2: "Fair",
    3: "Good",
    4: "Very good",
    5: "Excellent",
};

type BasketItemCardProps = {
    item: BasketItem;
    onAskToCancel: (item: BasketItem) => void;
    onRemove: (item: BasketItem) => void;
};

export default function BasketItemCard({ item, onAskToCancel, onRemove }: BasketItemCardProps) {
    const { changeQuantity, rate } = useBasket();
    const [hover, setHover] = useState(-1);
    const [menuAt, setMenuAt] = useState<MenuPlace | null>(null);
    const book = getBookById(item.bookId);
    if (!book) {
        return null;
    }

    function openContextMenu(event: React.MouseEvent) {
        if ((event.target as HTMLElement).closest("a")) {
            return;
        }
        event.preventDefault();
        setMenuAt({ mouse: { top: event.clientY, left: event.clientX } });
    }

    function closeMenu() {
        setMenuAt(null);
    }

    function command(action: () => void) {
        return () => {
            closeMenu();
            action();
        };
    }

    const menuId = `actions-${item.id}`;
    const shownRating = hover !== -1 ? hover : item.rating;
    const copies = item.quantity === 1 ? "1 copy" : `${item.quantity} copies`;

    return (
        <Paper variant="outlined" sx={{ p: 2 }} onContextMenu={openContextMenu}>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={1} sx={{ justifyContent: "space-between" }}>
                <Box>
                    <MuiLink component={Link} href={`/books/${book.id}`} variant="h6" underline="hover">
                        {book.title}
                    </MuiLink>
                    <Typography color="text.secondary">{book.author}</Typography>
                    <Typography variant="body2" color="text.secondary">
                        Reserved on {formatDate(item.reservedOn)}
                    </Typography>
                </Box>
                <Stack direction="row" spacing={0.5} sx={{ alignItems: "flex-start" }}>
                    <StatusChip status={item.status} />
                    <IconButton
                        size="small"
                        aria-label={`More actions for ${book.title}`}
                        aria-haspopup="menu"
                        aria-controls={menuAt ? menuId : undefined}
                        aria-expanded={menuAt ? "true" : undefined}
                        onClick={(event) => setMenuAt({ button: event.currentTarget })}
                        sx={{ mt: -0.5 }}
                    >
                        <MoreVertIcon fontSize="small" />
                    </IconButton>
                </Stack>
            </Stack>

            <Menu
                id={menuId}
                open={menuAt !== null}
                onClose={closeMenu}
                anchorReference={menuAt && "mouse" in menuAt ? "anchorPosition" : "anchorEl"}
                anchorPosition={menuAt && "mouse" in menuAt ? menuAt.mouse : undefined}
                anchorEl={menuAt && "button" in menuAt ? menuAt.button : null}
            >
                <MenuItem component={Link} href={`/books/${book.id}`} onClick={closeMenu}>
                    <ListItemIcon>
                        <MenuBookIcon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText>Open the book page</ListItemText>
                </MenuItem>
                <MenuItem disabled={!canRate(item)} component={Link} href={`/books/${book.id}?tab=reviews`} onClick={closeMenu}>
                    <ListItemIcon>
                        <RateReviewIcon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText>Write a review</ListItemText>
                </MenuItem>
                <MenuItem disabled={!canChange(item)} onClick={command(() => changeQuantity(item.id, item.quantity + 1))}>
                    <ListItemIcon>
                        <AddIcon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText>One copy more</ListItemText>
                </MenuItem>
                <Divider />
                <MenuItem disabled={!canChange(item)} onClick={command(() => onAskToCancel(item))}>
                    <ListItemIcon>
                        <BlockIcon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText>Cancel reservation…</ListItemText>
                </MenuItem>
                <MenuItem disabled={!canDelete(item)} onClick={command(() => onRemove(item))}>
                    <ListItemIcon>
                        <DeleteOutlinedIcon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText>Remove from basket</ListItemText>
                </MenuItem>
            </Menu>

            <Stack direction="row" spacing={2} sx={{ mt: 2, alignItems: "center", justifyContent: "space-between" }}>
                {canChange(item) ? (
                    <Stack direction="row" sx={{ alignItems: "center" }}>
                        <IconButton
                            aria-label={`One copy fewer of ${book.title}`}
                            onClick={() => changeQuantity(item.id, item.quantity - 1)}
                            disabled={item.quantity === 1}
                        >
                            <RemoveIcon />
                        </IconButton>
                        <Typography sx={{ minWidth: 72, textAlign: "center" }}>{copies}</Typography>
                        <IconButton
                            aria-label={`One copy more of ${book.title}`}
                            onClick={() => changeQuantity(item.id, item.quantity + 1)}
                        >
                            <AddIcon />
                        </IconButton>
                    </Stack>
                ) : (
                    <Typography color="text.secondary">
                        {copies} × {formatPrice(book.price)}
                    </Typography>
                )}
                <Typography
                    sx={{
                        fontWeight: 500,
                        textDecoration: item.status === "cancelled" ? "line-through" : "none",
                        color: item.status === "cancelled" ? "text.secondary" : "text.primary",
                    }}
                >
                    {formatPrice(book.price * item.quantity)}
                </Typography>
            </Stack>

            <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={1}
                sx={{ mt: 1, alignItems: { xs: "flex-start", sm: "center" }, justifyContent: "space-between" }}
            >
                {canRate(item) ? (
                    <Stack direction="row" spacing={1} sx={{ alignItems: "center", flexWrap: "wrap" }}>
                        <Typography variant="body2">
                            Your rating:
                        </Typography>
                        <Rating
                            name={`rating-${item.id}`}
                            value={item.rating ?? null}
                            onChange={(_event, value) => {
                                if (value !== null) {
                                    rate(item.id, value);
                                }
                            }}
                            onChangeActive={(_event, value) => setHover(value)}
                            getLabelText={(value) => `${value} star${value === 1 ? "" : "s"}, ${ratingWords[value]}`}
                        />
                        <Typography variant="body2" color="text.secondary">
                            {shownRating ? ratingWords[shownRating] : "Not rated yet"}
                        </Typography>
                    </Stack>
                ) : (
                    <Typography variant="body2" color="text.secondary">
                        {item.status === "reserved" ? "You can rate this book once it has arrived." : ""}
                    </Typography>
                )}

                {canChange(item) && (
                    <Button color="error" onClick={() => onAskToCancel(item)}>
                        Cancel reservation
                    </Button>
                )}
                {canDelete(item) && <Button onClick={() => onRemove(item)}>Remove</Button>}
            </Stack>
        </Paper>
    );
}
