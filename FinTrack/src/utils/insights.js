export const getHighestSpendingCategory = (transactions) => {
  const expenseTx = transactions.filter((t) => t.type === "expense");

  const map = {};

  expenseTx.forEach((t) => {
    map[t.category] = (map[t.category] || 0) + t.amount;
  });

  let maxCategory = "";
  let maxAmount = 0;

  for (let key in map) {
    if (map[key] > maxAmount) {
      maxAmount = map[key];
      maxCategory = key;
    }
  }

  return { category: maxCategory, amount: maxAmount };
};

// Monthly comparison (current vs previous)
export const getMonthlyComparison = (transactions) => {
  const now = new Date();
  const currentMonth = now.getMonth();
  const prevMonth = currentMonth - 1;

  let current = { income: 0, expense: 0 };
  let previous = { income: 0, expense: 0 };

  transactions.forEach((t) => {
    const month = new Date(t.date).getMonth();

    if (month === currentMonth) {
      if (t.type === "income") current.income += t.amount;
      else current.expense += t.amount;
    }

    if (month === prevMonth) {
      if (t.type === "income") previous.income += t.amount;
      else previous.expense += t.amount;
    }
  });

  return { current, previous };
};

// Smart observation
export const getInsightMessage = (transactions) => {
  const { category, amount } = getHighestSpendingCategory(transactions);
  const { current, previous } = getMonthlyComparison(transactions);

  let message = "";

  if (current.expense > previous.expense) {
    message += "⚠️ Your spending increased compared to last month. ";
  } else {
    message += "✅ You reduced your spending this month. ";
  }

  message += `Highest spending is on ${category} (₹${amount}).`;

  return message;
};