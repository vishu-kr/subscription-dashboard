import styles from './UsageBar.module.css';
import { getUsagePercent } from '../../utils/helpers';

export default function UsageBar({ label, used, limit, color }) {
  const pct = getUsagePercent(used, limit);
  const unlimited = limit >= 999;
  const warn = pct >= 80;
  const critical = pct >= 95;

  const barColor = critical ? 'var(--red)'
    : warn ? 'var(--yellow)'
    : color || 'var(--accent)';

  return (
    <div className={styles.item}>
      <div className={styles.top}>
        <span className={styles.label}>{label}</span>
        <span className={`${styles.count} ${warn && !unlimited ? styles.warn : ''}`}>
          {unlimited ? (
            <span className={styles.unlimited}>Unlimited</span>
          ) : (
            <>{used} <span className={styles.sep}>/</span> {limit}</>
          )}
        </span>
      </div>
      <div className={styles.track}>
        <div
          className={styles.fill}
          style={{
            width: unlimited ? '100%' : `${pct}%`,
            background: unlimited ? 'var(--green)' : barColor,
            opacity: unlimited ? 0.4 : 1,
          }}
        />
      </div>
      {warn && !unlimited && (
        <div className={styles.warning}>
          {critical ? '⚠ Usage critical — consider upgrading' : '↑ Approaching limit — upgrade recommended'}
        </div>
      )}
    </div>
  );
}
