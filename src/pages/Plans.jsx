import { useState } from 'react';
import { useSelector } from 'react-redux';
import { PLANS } from '../data/mockData';
import PlanCard from '../components/plans/PlanCard';
import UpgradeModal from '../components/plans/UpgradeModal';
import styles from './Plans.module.css';

export default function Plans() {
  const { subscription } = useSelector(s => s.subscription);
  const [billingCycle, setBillingCycle] = useState(subscription.billingCycle);
  const [selectedPlan, setSelectedPlan] = useState(null);

  const yearlyDiscount = (plan) => {
    const monthly = plan.monthlyPrice * 12;
    const yearly = plan.yearlyPrice;
    return Math.round((1 - yearly / monthly) * 100);
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Plans</h1>
        <p className={styles.subtitle}>Choose the plan that fits your needs</p>
      </div>

      <div className={styles.toggle}>
        <button
          className={`${styles.toggleBtn} ${billingCycle === 'monthly' ? styles.toggleActive : ''}`}
          onClick={() => setBillingCycle('monthly')}
        >
          Monthly
        </button>
        <button
          className={`${styles.toggleBtn} ${billingCycle === 'yearly' ? styles.toggleActive : ''}`}
          onClick={() => setBillingCycle('yearly')}
        >
          Yearly
          <span className={styles.saveBadge}>Save up to {yearlyDiscount(PLANS[2])}%</span>
        </button>
      </div>

      <div className={styles.grid}>
        {PLANS.map(plan => (
          <PlanCard
            key={plan.id}
            plan={plan}
            billingCycle={billingCycle}
            currentPlanId={subscription.planId}
            currentStatus={subscription.status}
            onSelect={() => setSelectedPlan(plan)}
          />
        ))}
      </div>

      {selectedPlan && (
        <UpgradeModal
          targetPlan={selectedPlan}
          billingCycle={billingCycle}
          onClose={() => setSelectedPlan(null)}
        />
      )}
    </div>
  );
}
