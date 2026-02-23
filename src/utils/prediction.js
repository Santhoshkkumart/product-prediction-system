export function getDemandLevel(sales) {
  const value = Number(sales || 0);

  if (value > 500) {
    return { label: "High demand", tone: "emerald" };
  }

  if (value >= 200) {
    return { label: "Medium demand", tone: "amber" };
  }

  return { label: "Low demand", tone: "rose" };
}

export function summarizeDemand(products) {
  return products.reduce(
    (acc, product) => {
      const demand = getDemandLevel(product.sales).label;
      if (demand === "High demand") acc.high += 1;
      if (demand === "Medium demand") acc.medium += 1;
      if (demand === "Low demand") acc.low += 1;
      return acc;
    },
    { high: 0, medium: 0, low: 0 }
  );
}

export function getTotalSales(products) {
  return products.reduce((sum, product) => sum + Number(product.sales || 0), 0);
}

export function getTotalRevenue(products) {
  return products.reduce(
    (sum, product) => sum + Number(product.sales || 0) * Number(product.price || 0),
    0
  );
}
