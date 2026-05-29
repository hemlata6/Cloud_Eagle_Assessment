import TextField from "@mui/material/TextField";

interface Props {
    value: string | number;
    onChange: (value: string) => void;
    type?: string;
}

const EditableCell = ({
    value,
    onChange,
    type = "text",
}: Props) => {
    return (
        <TextField
            size="small"
            type={type}
            value={value}
            variant="outlined"
            fullWidth
            onChange={(e) =>
                onChange(e.target.value)
            }
            sx={{
                "& .MuiOutlinedInput-root":
                {
                    borderRadius: "10px",
                    background:
                        "#ffffff",

                    "& fieldset": {
                        borderColor:
                            "#e2e8f0",
                    },

                    "&:hover fieldset":
                    {
                        borderColor:
                            "#94a3b8",
                    },

                    "&.Mui-focused fieldset":
                    {
                        borderColor:
                            "#3b82f6",
                    },
                },
            }}
        />
    );
};

export default EditableCell;