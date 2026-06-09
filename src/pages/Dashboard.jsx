import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { PLANS } from '../data/mockData';
import { resumeSubscription, reactivateSubscription, retryPayment } from '../store/slices/subscriptionSlice';
import { formatDate, formatCurrency, daysUntil } from '../utils/helpers';
import Badge from '../components/ui/Badge';
import Alert from '../components/ui/Alert';
import Button from '../components/ui/Button';
import UsageBar from '../components/ui/UsageBar';
import PauseModal from '../components/dashboard/PauseModal';
import CancelModal from '../components/dashboard/CancelModal';
import styles from './Dashboard.module.css';

export default function Dashboard() {
  const dispatch = useDispatch();
  const { subscription } = useSelector(s => s.subscription);
  const plan = PLANS.find(p => p.id === subscription.planId);

  const [showPause, setShowPause] = useState(false);
  const [showCancel, setShowCancel] = useState(false);

  const price = subscription.billingCycle === 'yearly' ? plan.yearlyPrice : plan.monthlyPrice;
  const daysLeft = daysUntil(subscription.nextBillingDate);
  const trialDaysLeft = daysUntil(subscription.trialEndsAt);
  const pauseDaysLeft = daysUntil(subscription.pausedUntil);

  const isActive = subscription.status === 'active';
  const isTrialing = subscription.status === 'trialing';
  const isPaused = subscription.status === 'paused';
  const isCancelled = subscription.status === 'cancelled';
  const isPaymentFailed = subscription.status === 'payment_failed';

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Dashboard</h1>
          <p className={styles.subtitle}>Manage your subscription and usage</p>
        </div>
        <div className={styles.headerActions}>
          {isActive && (
            <>
              <Button variant="secondary" size="sm" onClick={() => setShowPause(true)}>
                Pause
              </Button>
              <Button variant="danger" size="sm" onClick={() => setShowCancel(true)}>
                Cancel
              </Button>
            </>
          )}
          {isPaused && (
            <Button variant="success" size="sm" onClick={() => dispatch(resumeSubscription())}>
              Resume subscription
            </Button>
          )}
          {isCancelled && (
            <Button variant="primary" size="sm" onClick={() => dispatch(reactivateSubscription())}>
              Reactivate
            </Button>
          )}
        </div>
      </div>

      {isPaymentFailed && (
        <Alert type="error" title="Payment failed"
          action={<Button size="sm" onClick={() => dispatch(retryPayment())}>Update payment</Button>}>
          Your last payment couldn't be processed. Update your payment method to keep your subscription active.
        </Alert>
      )}
      {isTrialing && trialDaysLeft !== null && (
        <Alert type="info" title={`Trial ends in ${trialDaysLeft} day${trialDaysLeft !== 1 ? 's' : ''}`}>
          You're on a free trial. Add a payment method before your trial ends to keep access.
        </Alert>
      )}
      {isPaused && (
        <Alert type="warning" title={`Subscription paused${pauseDaysLeft ? ` — resumes in ${pauseDaysLeft} day${pauseDaysLeft !== 1 ? 's' : ''}` : ''}`}>
          {subscription.pauseReason && <>Reason: {subscription.pauseReason}. </>}
          Your subscription will automatically resume on {formatDate(subscription.pausedUntil)}.
        </Alert>
      )}
      {isCancelled && (
        <Alert type="error" title="Subscription cancelled">
          Your subscription was cancelled on {formatDate(subscription.cancelledAt)}. Reactivate to regain access.
        </Alert>
      )}

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Current plan</div>
          <div className={styles.statValue} style={{ color: plan.color }}>{plan.name}</div>
          <Badge status={subscription.status} />
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Billing cycle</div>
          <div className={styles.statValue}>{formatCurrency(price)}<span className={styles.period}>/{subscription.billingCycle === 'yearly' ? 'yr' : 'mo'}</span></div>
          <div className={styles.statSub}>{subscription.billingCycle === 'yearly' ? 'Yearly billing' : 'Monthly billing'}</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Next billing date</div>
          <div className={styles.statValue}>{isCancelled || isPaused ? '—' : formatDate(subscription.nextBillingDate)}</div>
          {!isCancelled && !isPaused && daysLeft !== null && (
            <div className={styles.statSub}>in {daysLeft} days</div>
          )}
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Payment method</div>
          <div className={styles.statValue} style={{ fontSize: 16 }}>
            {subscription.paymentMethod.brand} ····{subscription.paymentMethod.last4}
          </div>
          <div className={styles.statSub}>
            Expires {subscription.paymentMethod.expMonth}/{subscription.paymentMethod.expYear}
          </div>
        </div>
      </div>

      <div className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Usage this month</h2>
          <span className={styles.sectionSub}>Resets on {formatDate(subscription.currentPeriodEnd)}</span>
        </div>
        <div className={styles.usageCard}>
          <div className={styles.usageGrid}>
            <UsageBar
              label="Consultations"
              used={subscription.usage.consultations}
              limit={plan.limits.consultations}
              color={plan.color}
            />
            <UsageBar
              label="Reports generated"
              used={subscription.usage.reports}
              limit={plan.limits.reports}
              color={plan.color}
            />
            <UsageBar
              label="Support tickets"
              used={subscription.usage.supportTickets}
              limit={plan.limits.supportTickets}
              color={plan.color}
            />
          </div>
        </div>
      </div>

      <div className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Your plan includes</h2>
          <a href="/plans" className={styles.link} onClick={e => { e.preventDefault(); window.history.pushState({}, '', '/plans'); window.dispatchEvent(new PopStateEvent('popstate')); }}>View all plans →</a>
        </div>
        <div className={styles.featuresCard}>
          {plan.features.map(f => (
            <div key={f} className={styles.feature}>
              {f}
            </div>
          ))}
        </div>
      </div>

      {showPause && <PauseModal onClose={() => setShowPause(false)} />}
      {showCancel && <CancelModal onClose={() => setShowCancel(false)} />}
    </div>
  );
}
