import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { changePlan } from '../../store/slices/subscriptionSlice';
import { PLANS } from '../../data/mockData';
import { formatCurrency, formatDate } from '../../utils/helpers';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import styles from './UpgradeModal.module.css';

export default function UpgradeModal({ targetPlan, billingCycle, onClose }) {
  const dispatch = useDispatch();
  const { subscription } = useSelector(s => s.subscription);
  const currentPlan = PLANS.find(p => p.id === subscription.planId);

  const [step, setStep] = useState('confirm');
  const [loading, setLoading] = useState(false);

  const PLAN_ORDER = ['basic', 'plus', 'premium'];
  const isUpgrade = PLAN_ORDER.indexOf(targetPlan.id) > PLAN_ORDER.indexOf(currentPlan.id);

  const currentPrice = billingCycle === 'yearly' ? currentPlan.yearlyPrice : currentPlan.monthlyPrice;
  const targetPrice = billingCycle === 'yearly' ? targetPlan.yearlyPrice : targetPlan.monthlyPrice;
  const diff = targetPrice - currentPrice;
  const effectiveDate = isUpgrade ? 'Immediately' : `${formatDate(subscription.nextBillingDate)}`;

  const handleConfirm = () => {
    setLoading(true);
    setTimeout(() => {
      dispatch(changePlan({ planId: targetPlan.id, billingCycle }));
      setStep('done');
      setLoading(false);
    }, 900);
  };

  if (step === 'done') {
    return (
      <Modal title={isUpgrade ? 'Plan upgraded!' : 'Plan downgraded'} onClose={onClose} size="sm">
        <div className={styles.done}>
          <h3>Now on {targetPlan.name}</h3>
          <p>
            Your plan has been {isUpgrade ? 'upgraded' : 'downgraded'} to <strong>{targetPlan.name}</strong>.
            {isUpgrade ? ' Your new features are available immediately.' : ' Changes take effect on your next billing date.'}
          </p>
          <Button variant="primary" fullWidth onClick={onClose}>Done</Button>
        </div>
      </Modal>
    );
  }

  return (
    <Modal title={`${isUpgrade ? 'Upgrade' : 'Downgrade'} to ${targetPlan.name}`} onClose={onClose} size="sm">
      <div className={styles.content}>
        <div className={styles.planChange}>
          <div className={styles.planChip} style={{ borderColor: currentPlan.color }}>
            <span className={styles.planDot} style={{ background: currentPlan.color }} />
            {currentPlan.name}
          </div>
          <span className={styles.arrow}>→</span>
          <div className={styles.planChip} style={{ borderColor: targetPlan.color }}>
            <span className={styles.planDot} style={{ background: targetPlan.color }} />
            {targetPlan.name}
          </div>
        </div>

        <div className={styles.details}>
          <div className={styles.row}>
            <span>Current price</span>
            <span>{formatCurrency(currentPrice)}/{billingCycle === 'yearly' ? 'yr' : 'mo'}</span>
          </div>
          <div className={styles.row}>
            <span>New price</span>
            <strong>{formatCurrency(targetPrice)}/{billingCycle === 'yearly' ? 'yr' : 'mo'}</strong>
          </div>
          <div className={`${styles.row} ${styles.highlight}`}>
            <span>Difference</span>
            <span style={{ color: diff > 0 ? 'var(--red)' : 'var(--green)' }}>
              {diff > 0 ? '+' : ''}{formatCurrency(diff)}
            </span>
          </div>
          <div className={styles.row}>
            <span>Effective</span>
            <span>{effectiveDate}</span>
          </div>
        </div>

        {!isUpgrade && (
          <div className={styles.note}>
            You'll keep your current plan features until the end of the billing period.
          </div>
        )}

        <div className={styles.actions}>
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button variant="primary" loading={loading} onClick={handleConfirm}>
            Confirm {isUpgrade ? 'upgrade' : 'downgrade'}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
