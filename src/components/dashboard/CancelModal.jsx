import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { cancelSubscription } from '../../store/slices/subscriptionSlice';
import { CANCEL_REASONS } from '../../data/mockData';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import styles from './FormModal.module.css';

const LOST_BENEFITS = [
  'Access to all reports and history',
  'Consultation slots',
  'API access and integrations',
  'Priority support',
];

export default function CancelModal({ onClose }) {
  const dispatch = useDispatch();
  const [reason, setReason] = useState('');
  const [feedback, setFeedback] = useState('');
  const [step, setStep] = useState('form'); // form | confirm | done
  const [loading, setLoading] = useState(false);

  const handleConfirm = () => {
    setLoading(true);
    setTimeout(() => {
      dispatch(cancelSubscription({ reason, feedback }));
      setStep('done');
      setLoading(false);
    }, 900);
  };

  if (step === 'done') {
    return (
      <Modal title="Subscription cancelled" onClose={onClose} size="sm">
        <div className={styles.success}>
          <div className={styles.successIcon} style={{ color: 'var(--red)' }}>✕</div>
          <h3>We're sorry to see you go</h3>
          <p>Your subscription has been cancelled. You can reactivate at any time from the dashboard.</p>
          <Button variant="secondary" fullWidth onClick={onClose}>Close</Button>
        </div>
      </Modal>
    );
  }

  if (step === 'confirm') {
    return (
      <Modal title="Confirm cancellation" onClose={onClose} size="sm">
        <div className={styles.confirm}>
          <div className={styles.warningBox}>
            <div className={styles.warningTitle}>⚠ You will lose access to:</div>
            <ul className={styles.lostList}>
              {LOST_BENEFITS.map(b => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
          <div className={styles.confirmDetail}>
            <span>Reason</span><strong>{reason}</strong>
          </div>
          <div className={styles.actions}>
            <Button variant="secondary" onClick={() => setStep('form')}>Go back</Button>
            <Button variant="danger" loading={loading} onClick={handleConfirm}>
              Cancel subscription
            </Button>
          </div>
        </div>
      </Modal>
    );
  }

  return (
    <Modal title="Cancel subscription" onClose={onClose} size="sm">
      <div className={styles.form}>
        <div className={styles.field}>
          <label className={styles.label}>Why are you cancelling? <span className={styles.req}>*</span></label>
          <div className={styles.radioGroup}>
            {CANCEL_REASONS.map(r => (
              <label key={r} className={`${styles.radioLabel} ${reason === r ? styles.radioChecked : ''}`}>
                <input
                  type="radio"
                  name="reason"
                  value={r}
                  checked={reason === r}
                  onChange={() => setReason(r)}
                  className={styles.radioInput}
                />
                {r}
              </label>
            ))}
          </div>
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Anything else? <span className={styles.optional}>(optional)</span></label>
          <textarea
            className={styles.textarea}
            placeholder="Help us improve..."
            value={feedback}
            onChange={e => setFeedback(e.target.value)}
            rows={3}
          />
        </div>

        <div className={styles.actions}>
          <Button variant="secondary" onClick={onClose}>Keep subscription</Button>
          <Button variant="danger" disabled={!reason} onClick={() => setStep('confirm')}>
            Continue
          </Button>
        </div>
      </div>
    </Modal>
  );
}
