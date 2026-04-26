// src/utils/salesCalculations.js

export const formatCurrency = (amount) => {
  return `¥${(amount / 1000000).toFixed(1)}M`;
};

export const getTotalSales = (data) => {
  return data.reduce((total, item) => total + item.amount, 0);
};

export const getOrderCount = (data) => {
  return data.length;
};

export const getCustomerRatio = (data) => {
  const total = data.length;

  if (total === 0) {
    return {
      new: 0,
      existing: 0,
    };
  }

  const newCount = data.filter((item) => item.customerType === "new").length;
  const existingCount = data.filter(
    (item) => item.customerType === "existing"
  ).length;

  return {
    new: Math.round((newCount / total) * 100),
    existing: Math.round((existingCount / total) * 100),
  };
};

export const getMonthlySales = (data) => {
  const monthlySales = data.reduce((result, item) => {
    if (!result[item.date]) {
      result[item.date] = 0;
    }

    result[item.date] += item.amount;
    return result;
  }, {});

  return Object.entries(monthlySales).map(([month, totalSales]) => ({
    month,
    totalSales,
  }));
};

export const getTopCustomers = (data, limit = 5) => {
  const customerSales = data.reduce((result, item) => {
    if (!result[item.customer]) {
      result[item.customer] = {
        customer: item.customer,
        totalSales: 0,
        customerType: item.customerType,
      };
    }

    result[item.customer].totalSales += item.amount;
    return result;
  }, {});

  return Object.values(customerSales)
    .sort((a, b) => b.totalSales - a.totalSales)
    .slice(0, limit);
};

export const getCustomerTypeSales = (data) => {
  const result = {
    new: 0,
    existing: 0,
  };

  data.forEach((item) => {
    result[item.customerType] += item.amount;
  });

  return [
    { name: "新規", value: result.new },
    { name: "既存", value: result.existing },
  ];
};

export const getMonthOverMonthGrowth = (data, currentMonth, previousMonth) => {
  const currentSales = getTotalSales(
    data.filter((item) => item.date === currentMonth)
  );

  const previousSales = getTotalSales(
    data.filter((item) => item.date === previousMonth)
  );

  if (previousSales === 0) {
    return 0;
  }

  return Number((((currentSales - previousSales) / previousSales) * 100).toFixed(1));
};