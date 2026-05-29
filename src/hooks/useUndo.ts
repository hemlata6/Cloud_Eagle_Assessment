import { useDispatch } from "react-redux";
import { undoRow } from "../features/table/tableSlice";

export const useUndo = () => {
  const dispatch = useDispatch();

  const undo = (id: number) => {
    dispatch(undoRow(id));
  };

  return undo;
};