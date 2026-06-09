import { useState, useMemo } from 'react';
import { useSelector } from 'react-redux';
import { formatDate, formatCurrency } from '../utils/helpers';
import Badge from '../components/ui/Badge';
import styles from './Billing.module.css';

const SORT_OPTIONS = [
  { value: 'date-desc', label: 'Date (newest)' },
  { value: 'date-asc', label: 'Date (oldest)' },
  { value: 'amount-desc', label: 'Amount (high→low)' },
  { value: 'amount-asc', label: 'Amount (low→high)' },
];

export default function Billing() {
  const { billingHistory, subscription } = useSelector(s => s.subscription);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sort, setSort] = useState('date-desc');

  const filtered = useMemo(() => {
    let list = [...billingHistory];

    if (search) {
      const q = search.toLowerCase();
      list = list.filter(inv =>
        inv.id.toLowerCase().includes(q) ||
        inv.plan.toLowerCase().includes(q) ||
        inv.status.toLowerCase().includes(q)
      );
    }

    if (statusFilter !== 'all') {
      list = list.filter(inv => inv.status === statusFilter);
    }

    const [field, dir] = sort.split('-');
    list.sort((a, b) => {
      let va = field === 'date' ? new Date(a.date) : a.amount;
      let vb = field === 'date' ? new Date(b.date) : b.amount;
      return dir === 'asc' ? va - vb : vb - va;
    });

    return list;
  }, [billingHistory, search, statusFilter, sort]);

  const total = billingHistory.filter(i => i.status === 'paid').reduce((s, i) => s + i.amount, 0);

  // const handleDownload = (inv) => {
  //   const content = `INVOICE\n\nID: ${inv.id}\nDate: ${formatDate(inv.date)}\nPlan: ${inv.plan}\nAmount: ${formatCurrency(inv.amount)}\nStatus: ${inv.status.toUpperCase()}\n\nThank you for your subscription.`;
  //   const blob = new Blob([content], { type: 'text/plain' });
  //   const url = URL.createObjectURL(blob);
  //   const a = document.createElement('a');
  //   a.href = url;
  //   a.download = `${inv.id}.txt`;
  //   a.click();
  //   URL.revokeObjectURL(url);
  // };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Billing</h1>
        <p className={styles.subtitle}>View invoices and payment history</p>
      </div>

      <div className={styles.summaryGrid}>
        <div className={styles.summaryCard}>
          <div className={styles.summaryLabel}>Total paid</div>
          <div className={styles.summaryValue}>{formatCurrency(total)}</div>
        </div>
        <div className={styles.summaryCard}>
          <div className={styles.summaryLabel}>Invoices</div>
          <div className={styles.summaryValue}>{billingHistory.length}</div>
        </div>
        <div className={styles.summaryCard}>
          <div className={styles.summaryLabel}>Payment method</div>
          <div className={styles.summaryValue} style={{ fontSize: 16 }}>
            {subscription.paymentMethod.brand} ····{subscription.paymentMethod.last4}
          </div>
          <div className={styles.summarySub}>
            Exp {subscription.paymentMethod.expMonth}/{subscription.paymentMethod.expYear}
          </div>
        </div>
      </div>

      <div className={styles.tableSection}>
        <div className={styles.toolbar}>
          <div className={styles.search}>
            <span className={styles.searchIcon}>⌕</span>
            <input
              className={styles.searchInput}
              placeholder="Search invoices..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <div className={styles.filters}>
            <select
              className={styles.filterSelect}
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
            >
              <option value="all">All statuses</option>
              <option value="paid">Paid</option>
              <option value="failed">Failed</option>
              <option value="refunded">Refunded</option>
            </select>

            <select
              className={styles.filterSelect}
              value={sort}
              onChange={e => setSort(e.target.value)}
            >
              {SORT_OPTIONS.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Invoice</th>
                <th>Date</th>
                <th>Plan</th>
                <th>Amount</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className={styles.empty}>No invoices match your filters</td>
                </tr>
              ) : (
                filtered.map(inv => (
                  <tr key={inv.id} className={styles.row}>
                    <td className={styles.invId}>{inv.id}</td>
                    <td className={styles.date}>{formatDate(inv.date)}</td>
                    <td>{inv.plan}</td>
                    <td className={styles.amount}>{formatCurrency(inv.amount)}</td>
                    <td><Badge status={inv.status} /></td>
                    {/* <td>
                      <button
                        className={styles.downloadBtn}
                        onClick={() => handleDownload(inv)}
                        title="Download invoice"
                      >
                        ↓
                      </button>
                    </td> */}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className={styles.tableFooter}>
          {filtered.length} invoice{filtered.length !== 1 ? 's' : ''}
          {statusFilter !== 'all' || search ? ` matching current filters` : ''}
        </div>
      </div>
    </div>
  );
}
