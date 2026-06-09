import { formatCurrency } from '../../utils/helpers';
import Button from '../ui/Button';
import styles from './PlanCard.module.css';

export default function PlanCard({ plan, billingCycle, currentPlanId, currentStatus, onSelect }) {
  const price = billingCycle === 'yearly' ? plan.yearlyPrice : plan.monthlyPrice;
  const isCurrent = plan.id === currentPlanId;
  const isCancelled = currentStatus === 'cancelled';

  const PLAN_ORDER = ['basic', 'plus', 'premium'];
  const currentIdx = PLAN_ORDER.indexOf(currentPlanId);
  const planIdx = PLAN_ORDER.indexOf(plan.id);
  const isUpgrade = planIdx > currentIdx;

  const canSwitch = !isCancelled && !isCurrent;

  let btnLabel = 'Current plan';
  let btnVariant = 'secondary';

  if (!isCurrent) {
    if (isCancelled) { btnLabel = 'Reactivate'; btnVariant = 'primary'; }
    else if (isUpgrade) { btnLabel = 'Upgrade'; btnVariant = 'primary'; }
    else { btnLabel = 'Downgrade'; btnVariant = 'secondary'; }
  }

  return (
    <div className={`${styles.card} ${isCurrent ? styles.current : ''} ${plan.popular ? styles.popular : ''}`}>

      {isCurrent && <div className={styles.currentBadge}>Current</div>}

      <div className={styles.planHeader}>
        <div className={styles.dot} style={{ background: plan.color }} />
        <h3 className={styles.planName} style={{ color: plan.color }}>{plan.name}</h3>
      </div>

      <div className={styles.desc}>{plan.description}</div>

      <div className={styles.pricing}>
        <span className={styles.price}>{formatCurrency(price)}</span>
        <span className={styles.period}>/{billingCycle === 'yearly' ? 'year' : 'month'}</span>
      </div>

      {billingCycle === 'yearly' && (
        <div className={styles.yearlyNote}>
          {formatCurrency(plan.monthlyPrice)}/mo billed yearly
        </div>
      )}

      <div className={styles.divider} />

      <ul className={styles.features}>
        {plan.features.map(f => (
          <li key={f} className={styles.feature}>
            <span className={styles.check}>✓</span>
            {f}
          </li>
        ))}
      </ul>

      <div className={styles.cardAction}>
        <Button
          variant={isCurrent ? 'ghost' : btnVariant}
          fullWidth
          disabled={isCurrent}
          onClick={onSelect}
        >
          {btnLabel}
        </Button>
      </div>
    </div>
  );
}
