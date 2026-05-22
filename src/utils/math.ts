export const roundTo = (value: number, decimals = 1): number => {
  const multiplier = 10 ** decimals;
  return Math.round(value * multiplier) / multiplier;
};

export const sum = (values: number[]): number =>
  values.reduce((total, value) => total + value, 0);
