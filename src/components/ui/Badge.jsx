import styles from './Badge.module.css';

const variants = {
  active: 'green',
  trialing: 'blue',
  paused: 'yellow',
  cancelled: 'red',
  payment_failed: 'red',
  paid: 'green',
  failed: 'red',
  refunded: 'yellow',
  pending: 'blue',
};

const labels = {
  active: 'Active',
  trialing: 'Trialing',
  paused: 'Paused',
  cancelled: 'Cancelled',
  payment_failed: 'Payment Failed',
  paid: 'Paid',
  failed: 'Failed',
  refunded: 'Refunded',
  pending: 'Pending',
};

export default function Badge({ status, custom }) {
  // const variant = variants[status] || 'gray';
  const label = custom || labels[status] || status;
  return (
    <span>
      <span />
      {label}
    </span>
  );
}
