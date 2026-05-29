import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Employee } from "./types";

interface TableState {
    rows: Employee[];
    originalRows: Employee[];
    editedRows: Record<number, Employee>;
}

const initialState: TableState = {
    rows: [],
    originalRows: [],
    editedRows: {},
};

const tableSlice = createSlice({
    name: "table",
    initialState,
    reducers: {
        setRows(state, action: PayloadAction<Employee[]>) {

            state.rows = action.payload;
            state.originalRows = JSON.parse(
                JSON.stringify(action.payload)
            );
        },

        updateCell(
            state,
            action: PayloadAction<{
                id: number;
                field: keyof Employee;
                value: string | number;
            }>
        ) {
            console.log('action.payload', action.payload);
            const { id, field, value } = action.payload;

            const row = state.rows.find((r) => r.id === id);
            if (row) {
                (row[field] as any) = value;
                state.editedRows[id] = { ...row };
            }
        },

        saveRow(state, action: PayloadAction<number>) {
            const id = action.payload;

            const row = state.rows.find((r) => r.id === id);

            if (row) {
                const index = state.originalRows.findIndex(
                    (r) => r.id === id
                );

                state.originalRows[index] = { ...row };

                delete state.editedRows[id];
            }
        },

        cancelEdit(state, action: PayloadAction<number>) {
            const id = action.payload;

            const original = state.originalRows.find(
                (r) => r.id === id
            );

            const index = state.rows.findIndex(
                (r) => r.id === id
            );

            if (original && index !== -1) {
                state.rows[index] = { ...original };
                delete state.editedRows[id];
            }
        },

        undoRow(state, action: PayloadAction<number>) {
            const id = action.payload;

            const original = state.originalRows.find(
                (r) => r.id === id
            );

            const index = state.rows.findIndex(
                (r) => r.id === id
            );

            if (original && index !== -1) {
                state.rows[index] = { ...original };
            }
        },
    },
});

export const {
    setRows,
    updateCell,
    saveRow,
    cancelEdit,
    undoRow,
} = tableSlice.actions;

export default tableSlice.reducer;