import {
    flexRender,
    getCoreRowModel,
    getSortedRowModel,
    useReactTable,
    createColumnHelper,
} from "@tanstack/react-table";

import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    TableSortLabel,
} from "@mui/material";

import type { SortingState } from "@tanstack/react-table";

import { useMemo, useState } from "react";

import { useDispatch } from "react-redux";

import EditableCell from "./EditableCell";

import RowActions from "./RowActions";

import {
    updateCell,
    saveRow,
    cancelEdit,
    undoRow,
} from "../../features/table/tableSlice";
import type { Employee } from "../../features/table/types";

interface Props {
    rows: Employee[];
}

const columnHelper =
    createColumnHelper<Employee>();

const EditableTable = ({ rows }: Props) => {
    const dispatch = useDispatch();

    const [sorting, setSorting] =
        useState<SortingState>([]);

    const columns = useMemo(
        () => [
            columnHelper.accessor("name", {
                header: "Name",

                cell: (info) => {
                    const row = info.row.original;

                    return (
                        <EditableCell
                            value={row.name}
                            onChange={(value) =>
                                dispatch(
                                    updateCell({
                                        id: row.id,
                                        field: "name",
                                        value,
                                    })
                                )
                            }
                        />
                    );
                },
            }),

            columnHelper.accessor("email", {
                header: "Email",

                cell: (info) => {
                    const row = info.row.original;

                    return (
                        <EditableCell
                            value={row.email}
                            onChange={(value) =>
                                dispatch(
                                    updateCell({
                                        id: row.id,
                                        field: "email",
                                        value,
                                    })
                                )
                            }
                        />
                    );
                },
            }),

            columnHelper.accessor("salary", {
                header: "Salary",

                cell: (info) => {
                    const row = info.row.original;

                    return (
                        <EditableCell
                            type="number"
                            value={row.salary}
                            onChange={(value) =>
                                dispatch(
                                    updateCell({
                                        id: row.id,
                                        field: "salary",
                                        value: Number(value),
                                    })
                                )
                            }
                        />
                    );
                },
            }),

            columnHelper.accessor("quantity", {
                header: "Quantity",

                cell: (info) => {
                    const row = info.row.original;

                    return (
                        <EditableCell
                            type="number"
                            value={row.quantity}
                            onChange={(value) =>
                                dispatch(
                                    updateCell({
                                        id: row.id,
                                        field: "quantity",
                                        value: Number(value),
                                    })
                                )
                            }
                        />
                    );
                },
            }),

            columnHelper.display({
                id: "actions",

                header: "Actions",

                cell: (info) => {
                    const row = info.row.original;

                    return (
                        <RowActions
                            onSave={() =>
                                dispatch(saveRow(row.id))
                            }
                            onCancel={() =>
                                dispatch(cancelEdit(row.id))
                            }
                            onUndo={() =>
                                dispatch(undoRow(row.id))
                            }
                        />
                    );
                },
            }),
        ],
        [dispatch]
    );

    const table = useReactTable({
        data: rows,
        columns,

        state: {
            sorting,
        },

        onSortingChange: setSorting,

        getCoreRowModel:
            getCoreRowModel(),

        getSortedRowModel:
            getSortedRowModel(),
    });

    return (
        <TableContainer
            component={Paper}
            elevation={3}
            sx={{
                borderRadius: "16px",
                overflowX: "auto",
                maxWidth: "100%",
                border: "1px solid #e0e0e0",

                "&::-webkit-scrollbar": {
                    height: 8,
                },

                "&::-webkit-scrollbar-thumb": {
                    background: "#cbd5e1",
                    borderRadius: "10px",
                },
            }}
        >
            <Table
                stickyHeader
                sx={{
                    minWidth: 1000,
                }}
            >
                <TableHead>
                    {table
                        .getHeaderGroups()
                        .map((headerGroup) => (
                            <TableRow
                                key={headerGroup.id}
                            >
                                {headerGroup.headers.map(
                                    (header) => (
                                        <TableCell
                                            key={header.id}
                                            sx={{
                                                background:
                                                    "#f8fafc",
                                                fontWeight: 700,
                                                fontSize: "14px",
                                                color: "#1e293b",
                                                borderBottom:
                                                    "1px solid #e2e8f0",
                                                py: 2,
                                            }}
                                        >
                                            {header.isPlaceholder
                                                ? null
                                                : (
                                                    <TableSortLabel
                                                        active={
                                                            header.column.getIsSorted() !==
                                                            false
                                                        }
                                                        direction={
                                                            header.column.getIsSorted() ===
                                                                "asc"
                                                                ? "asc"
                                                                : "desc"
                                                        }
                                                        hideSortIcon={
                                                            false
                                                        }
                                                        onClick={header.column.getToggleSortingHandler()}
                                                        sx={{
                                                            fontWeight: 700,

                                                            "& .MuiTableSortLabel-icon":
                                                            {
                                                                opacity: 1,
                                                            },
                                                        }}
                                                    >
                                                        {flexRender(
                                                            header.column
                                                                .columnDef
                                                                .header,
                                                            header.getContext()
                                                        )}
                                                    </TableSortLabel>
                                                )}
                                        </TableCell>
                                    )
                                )}
                            </TableRow>
                        ))}
                </TableHead>

                <TableBody>
                    {table
                        .getRowModel()
                        .rows.map((row) => (
                            <TableRow
                                key={row.id}
                                hover
                                sx={{
                                    transition:
                                        "all 0.2s ease",

                                    "&:hover": {
                                        backgroundColor:
                                            "#f8fafc",
                                    },

                                    "& td": {
                                        borderBottom:
                                            "1px solid #f1f5f9",
                                    },
                                }}
                            >
                                {row
                                    .getVisibleCells()
                                    .map((cell) => (
                                        <TableCell
                                            key={cell.id}
                                            sx={{
                                                py: 1.5,
                                            }}
                                        >
                                            {flexRender(
                                                cell.column
                                                    .columnDef.cell,
                                                cell.getContext()
                                            )}
                                        </TableCell>
                                    ))}
                            </TableRow>
                        ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
};

export default EditableTable;