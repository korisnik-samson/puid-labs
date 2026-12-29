"use client";

import { useEffect, useState } from "react";
import MuiLink from "@mui/material/Link";
import Paper from "@mui/material/Paper";
import Skeleton from "@mui/material/Skeleton";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";
import TableSortLabel from "@mui/material/TableSortLabel";
import { useBasket } from "@/components/BasketProvider";
import Link from "@/components/Link";
import StatusChip from "@/components/StatusChip";
import { formatDate, formatPrice } from "@/lib/format";
import { historyRows, sortRows, type SortColumn, type SortDirection } from "@/lib/history";

const columns: { id: SortColumn | "status"; label: string; numeric?: boolean; sortable: boolean }[] = [
    { id: "title", label: "Book", sortable: true },
    { id: "reservedOn", label: "Reserved on", sortable: true },
    { id: "quantity", label: "Copies", numeric: true, sortable: true },
    { id: "status", label: "Status", sortable: false },
    { id: "total", label: "Total", numeric: true, sortable: true },
];

export default function HistoryTable() {
    const { items, ready } = useBasket();
    const [loaded, setLoaded] = useState(false);
    const [orderBy, setOrderBy] = useState<SortColumn>("reservedOn");
    const [direction, setDirection] = useState<SortDirection>("desc");
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(5);

    useEffect(() => {
        if (!ready) {
            return;
        }
        const timer = setTimeout(() => setLoaded(true), 600);
        return () => clearTimeout(timer);
    }, [ready]);

    const rows = sortRows(historyRows(items), orderBy, direction);
    const shown = rows.slice(page * rowsPerPage, (page + 1) * rowsPerPage);

    function sortBy(column: SortColumn) {
        if (column === orderBy) {
            setDirection(direction === "asc" ? "desc" : "asc");
        } else {
            setOrderBy(column);
            setDirection(column === "reservedOn" || column === "total" ? "desc" : "asc");
        }
        setPage(0);
    }

    return (
        <Paper variant="outlined">
            <TableContainer>
                <Table aria-label="Your reservations">
                    <TableHead>
                        <TableRow>
                            {columns.map((column) => (
                                <TableCell
                                    key={column.id}
                                    align={column.numeric ? "right" : "left"}
                                    sortDirection={orderBy === column.id ? direction : false}
                                >
                                    {column.sortable ? (
                                        <TableSortLabel
                                            active={orderBy === column.id}
                                            direction={orderBy === column.id ? direction : "asc"}
                                            onClick={() => sortBy(column.id as SortColumn)}
                                        >
                                            {column.label}
                                        </TableSortLabel>
                                    ) : (
                                        column.label
                                    )}
                                </TableCell>
                            ))}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {!loaded &&
                            [0, 1, 2].map((n) => (
                                <TableRow key={n}>
                                    {columns.map((column) => (
                                        <TableCell key={column.id}>
                                            <Skeleton />
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))}
                        {loaded && rows.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={columns.length} align="center" sx={{ py: 4 }}>
                                    You haven&apos;t reserved anything yet. <Link href="/">Browse the catalogue</Link>
                                </TableCell>
                            </TableRow>
                        )}
                        {loaded &&
                            shown.map((row) => (
                                <TableRow key={row.id} hover>
                                    <TableCell>
                                        <MuiLink component={Link} href={`/books/${row.bookId}`} underline="hover">
                                            {row.title}
                                        </MuiLink>
                                    </TableCell>
                                    <TableCell sx={{ whiteSpace: "nowrap" }}>{formatDate(row.reservedOn)}</TableCell>
                                    <TableCell align="right">{row.quantity}</TableCell>
                                    <TableCell>
                                        <StatusChip status={row.status} short />
                                    </TableCell>
                                    <TableCell align="right">{formatPrice(row.total)}</TableCell>
                                </TableRow>
                            ))}
                    </TableBody>
                </Table>
            </TableContainer>
            <TablePagination
                component="div"
                count={rows.length}
                page={page}
                onPageChange={(_event, newPage) => setPage(newPage)}
                rowsPerPage={rowsPerPage}
                onRowsPerPageChange={(event) => {
                    setRowsPerPage(Number(event.target.value));
                    setPage(0);
                }}
                rowsPerPageOptions={[5, 10, 25]}
                sx={{
                    "& .MuiTablePagination-selectLabel, & .MuiTablePagination-input": {
                        display: { xs: "none", sm: "flex" },
                    },
                }}
            />
        </Paper>
    );
}
