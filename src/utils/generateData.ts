import type { Employee } from "../features/table/types";

export const generateRows = (
  count = 10000
): Employee[] => {
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    name: `User ${i + 1}`,
    email: `user${i + 1}@mail.com`,
    salary: Math.floor(Math.random() * 100000),
    quantity: Math.floor(Math.random() * 100),
  }));
};