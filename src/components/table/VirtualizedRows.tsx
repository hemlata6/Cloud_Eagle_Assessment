import TablePagination from "@mui/material/TablePagination";

interface Props {
    count: number;
    page: number;
    rowsPerPage: number;
    onPageChange: any;
    onRowsPerPageChange: any;
}

const Pagination = ({
    count,
    page,
    rowsPerPage,
    onPageChange,
    onRowsPerPageChange,
}: Props) => {
    return (
        <TablePagination
            component="div"
            count={count}
            page={page}
            rowsPerPage={rowsPerPage}
            onPageChange={onPageChange}
            onRowsPerPageChange={
                onRowsPerPageChange
            }
        />
    );
};

export default Pagination;