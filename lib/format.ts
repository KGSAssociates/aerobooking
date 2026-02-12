export const formatCurrency = (num: number | undefined | null) => {
  const n = Number(num) || 0;
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

export default formatCurrency;
