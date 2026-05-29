import { useEffect, useMemo, useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import EditableTable from "../components/table/EditableTable";

import TableToolbar from "../components/table/TableToolbar";

import Pagination from "../components/table/Pagination";

import { generateRows } from "../utils/generateData";

import { exportCSV } from "../utils/exportCSV";

import { setRows } from "../features/table/tableSlice";


import { useDebounce } from "../hooks/useDebounce";
import type { RootState } from "../app/store";

const Home = () => {

    const dispatch = useDispatch();

    const rows = useSelector(
        (state: RootState) => state.table.rows
    );

    const [search, setSearch] = useState("");

    const debouncedSearch =
        useDebounce(search);

    const [page, setPage] = useState(0);

    const [rowsPerPage, setRowsPerPage] =
        useState(20);

    useEffect(() => {
        dispatch(setRows(generateRows()));
    }, [dispatch]);

    const filteredRows = useMemo(() => {
        return rows.filter(
            (row) =>
                row.name
                    .toLowerCase()
                    .includes(
                        debouncedSearch.toLowerCase()
                    ) ||
                row.email
                    .toLowerCase()
                    .includes(
                        debouncedSearch.toLowerCase()
                    )
        );
    }, [rows, debouncedSearch]);

    const paginatedRows = useMemo(() => {
        const start = page * rowsPerPage;

        return filteredRows.slice(
            start,
            start + rowsPerPage
        );
    }, [filteredRows, page, rowsPerPage]);

    useEffect(() => {
        setPage(0);
    }, [debouncedSearch]);

    console.log('filteredRows', filteredRows, paginatedRows);

    return (
        <div style={{
            padding: 40,
            background: "#f1f5f9",
            // minHeight: "100vh",
        }}>
            <TableToolbar
                search={search}
                setSearch={setSearch}
                onExport={() =>
                    exportCSV(filteredRows)
                }
            />
            <EditableTable rows={paginatedRows} />
            <Pagination
                count={filteredRows.length}
                page={page}
                rowsPerPage={rowsPerPage}
                onPageChange={(_, newPage) => {
                    setPage(newPage);
                }}
                onRowsPerPageChange={(e) => {
                    setRowsPerPage(Number(e.target.value));
                    setPage(0);
                }}
            />
        </div>
    );
};

export default Home;