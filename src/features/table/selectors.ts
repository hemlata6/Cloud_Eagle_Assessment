import type { RootState } from "../../app/store";

export const selectRows = (state: RootState) =>
  state.table.rows;