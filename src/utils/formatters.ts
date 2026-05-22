import { roundTo } from "./math";

export const formatNumber = (value: number, decimals = 0): string =>
  new Intl.NumberFormat("en-GB", {
    maximumFractionDigits: decimals,
    minimumFractionDigits: decimals,
  }).format(roundTo(value, decimals));

export const formatRate = (value: number): string => `${formatNumber(value, 1)} pph`;

export const formatEmployeeName = (firstName: string, lastName: string): string =>
  `${firstName} ${lastName}`.trim();
