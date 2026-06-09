export const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
  });
};

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency', currency: 'USD', minimumFractionDigits: 0,
  }).format(amount);
};

export const addDays = (dateStr, days) => {
  const d = new Date(dateStr || new Date());
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
};

export const daysUntil = (dateStr) => {
  if (!dateStr) return null;
  const diff = new Date(dateStr) - new Date();
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
};

export const getPlanPrice = (plan, billingCycle) => {
  return billingCycle === 'yearly' ? plan.yearlyPrice : plan.monthlyPrice;
};

export const getUsagePercent = (used, limit) => {
  if (limit >= 999) return 0;
  return Math.min(100, Math.round((used / limit) * 100));
};
