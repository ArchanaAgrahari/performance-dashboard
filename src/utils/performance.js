export function calculateStats(data) {
  const total = data.reduce((sum, row) => sum + row.amount, 0);
  const avg = data.length ? total / data.length : 0;
  const totalUnits = data.reduce((sum, row) => sum + row.units, 0);

  return {
    totalRevenue: total,
    avgOrderValue: avg,
    totalUnits,
    totalOrders: data.length,
  };
}

export function formatCurrency(num) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(num);
}
