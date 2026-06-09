import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import styles from './Sidebar.module.css';

const NAV = [
  { to: '/', label: 'Dashboard' },
  { to: '/plans', label: 'Plans' },
  { to: '/billing', label: 'Billing', },
];

export default function Sidebar() {
  const status = useSelector(s => s.subscription.subscription.status);

  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <div className={styles.logo}>
          <span className={styles.logoMark}>S</span>
        </div>
        <div>
          <div className={styles.brandName}>Subscription</div>
          <div className={styles.brandSub}>Dashboard</div>
        </div>
      </div>

      <nav className={styles.nav}>
        {NAV.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `${styles.navItem} ${isActive ? styles.active : ''}`
            }
          >
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className={styles.user}>
        <div className={styles.userInfo}>
          <div className={styles.userName}>Vishu</div>
          <div className={styles.userEmail}>vishu@gmail.com</div>
        </div>
      </div>
    </aside>
  );
}
