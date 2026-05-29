import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";

interface Props {
    onSave: () => void;
    onCancel: () => void;
    onUndo: () => void;
}

const RowActions = ({
    onSave,
    onCancel,
    onUndo,
}: Props) => {
    return (
        <Stack
            direction="row"
            spacing={1}
        >
            <Button
                variant="contained"
                size="small"
                sx={{
                    borderRadius: "8px",
                    textTransform: "none",
                    boxShadow: "none",
                }}
                onClick={onSave}
            >
                Save
            </Button>

            <Button
                variant="outlined"
                size="small"
                sx={{
                    borderRadius: "8px",
                    textTransform: "none",
                }}
                onClick={onCancel}
            >
                Cancel
            </Button>

            <Button
                variant="text"
                size="small"
                sx={{
                    borderRadius: "8px",
                    textTransform: "none",
                }}
                onClick={onUndo}
            >
                Undo
            </Button>
        </Stack>
    );
};

export default RowActions;