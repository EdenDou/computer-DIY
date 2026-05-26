import type { BuildSelection } from "@/types";

export const yuan = new Intl.NumberFormat("zh-CN", {
  style: "currency",
  currency: "CNY",
  maximumFractionDigits: 0
});

export function calculateTotal(selection: BuildSelection) {
  return Object.values(selection).reduce((sum, part) => sum + (part?.price ?? 0), 0);
}
