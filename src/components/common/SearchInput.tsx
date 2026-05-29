import TextField from "@mui/material/TextField";

interface Props {
    value: string;
    onChange: (value: string) => void;
}

const SearchInput = ({
    value,
    onChange,
}: Props) => {
    return (
        <TextField
            label="Search..."
            size="small"
            fullWidth
            value={value}
            onChange={(e) =>
                onChange(e.target.value)
            }
            sx={{
                "& .MuiOutlinedInput-root":
                {
                    borderRadius: "10px",
                },
            }}
        />
    );
};

export default SearchInput;