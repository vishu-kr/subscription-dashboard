import styles from './Alert.module.css';

export default function Alert({ type = 'info', title, children, action }) {
  return (
    <div className={`${styles.alert} ${styles[type]}`}>
      <div className={styles.icon}>
        {type === 'warning' && '⚠'}
        {type === 'error' && '✕'}
        {type === 'success' && '✓'}
        {type === 'info' && 'ℹ'}
      </div>
      <div className={styles.content}>
        {title && <div className={styles.title}>{title}</div>}
        <div className={styles.body}>{children}</div>
      </div>
      {action && <div className={styles.action}>{action}</div>}
    </div>
  );
}
