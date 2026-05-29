import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

import SearchInput from "../common/SearchInput";

interface Props {
    search: string;
    setSearch: (value: string) => void;
    onExport: () => void;
}

const TableToolbar = ({
    search,
    setSearch,
    onExport,
}: Props) => {
    return (
        <Box
            sx={{
                // display: "flex",
                // justifyContent: "space-between",
                // textAlign: "left",
                padding: "20px",
                marginBottom: "20px",
                background: "#ffffff",
                borderRadius: "16px",
                border:
                    "1px solid #e2e8f0",
            }}
        >
            <Box>
                <Typography
                    variant="h5"
                    sx={{ color: "#000", mb: 1, fontWeight: "bold" }}

                >
                    Employee Table
                </Typography>

                <Typography
                    variant="body2"
                    color="text.secondary"
                >
                    Manage employee data
                </Typography>
            </Box>

            <Box
                sx={{
                    display: "flex",
                    flexDirection: {
                        xs: "column",
                        sm: "row",
                    },

                    justifyContent: "space-between",

                    alignItems: {
                        xs: "stretch",
                        sm: "center",
                    },

                    gap: 2,
                    marginTop: "16px",
                    width: "100%",
                }}
            >
                <Box
                    sx={{
                        width: {
                            xs: "100%",
                            sm: "70%",
                            md: "350px",
                        },
                    }}
                >
                    <SearchInput
                        value={search}
                        onChange={setSearch}
                    />
                </Box>

                <Button
                    variant="contained"
                    onClick={onExport}
                    sx={{
                        borderRadius: "10px",
                        textTransform: "none",
                        boxShadow: "none",
                        whiteSpace: "nowrap",
                        minWidth: "140px",
                        height: "40px",
                        alignSelf: {
                            xs: "stretch",
                            sm: "center",
                        },
                    }}
                >
                    Export CSV
                </Button>
            </Box>
        </Box>
    );
};

export default TableToolbar;