import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { pauseSubscription } from '../../store/slices/subscriptionSlice';
import { PAUSE_REASONS, PAUSE_DURATIONS } from '../../data/mockData';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import styles from './FormModal.module.css';

export default function PauseModal({ onClose }) {
  const dispatch = useDispatch();
  const [duration, setDuration] = useState(7);
  const [reason, setReason] = useState('');
  const [notes, setNotes] = useState('');
  const [step, setStep] = useState('form');
  const [loading, setLoading] = useState(false);

  const canSubmit = reason.trim();

  const handleConfirm = () => {
    setLoading(true);
    setTimeout(() => {
      dispatch(pauseSubscription({ duration, reason }));
      setStep('done');
      setLoading(false);
    }, 800);
  };

  if (step === 'done') {
    return (
      <Modal title="Subscription paused" onClose={onClose} size="sm">
        <div className={styles.success}>
          <div className={styles.successIcon}>⏸</div>
          <h3>Paused for {duration} days</h3>
          <p>Your subscription is paused. It will automatically resume after the pause period ends.</p>
          <Button variant="primary" fullWidth onClick={onClose}>Done</Button>
        </div>
      </Modal>
    );
  }

  if (step === 'confirm') {
    return (
      <Modal title="Confirm pause" onClose={onClose} size="sm">
        <div className={styles.confirm}>
          <div className={styles.confirmDetail}>
            <span>Duration</span><strong>{duration} days</strong>
          </div>
          <div className={styles.confirmDetail}>
            <span>Reason</span><strong>{reason}</strong>
          </div>
          <div className={styles.confirmNote}>
            You won't be billed during the pause period. Your plan and data are preserved.
          </div>
          <div className={styles.actions}>
            <Button variant="secondary" onClick={() => setStep('form')}>Back</Button>
            <Button variant="primary" loading={loading} onClick={handleConfirm}>Confirm pause</Button>
          </div>
        </div>
      </Modal>
    );
  }

  return (
    <Modal title="Pause subscription" onClose={onClose} size="sm">
      <div className={styles.form}>
        <div className={styles.field}>
          <label className={styles.label}>Pause duration</label>
          <div className={styles.pills}>
            {PAUSE_DURATIONS.map(d => (
              <button
                key={d.value}
                className={`${styles.pill} ${duration === d.value ? styles.pillActive : ''}`}
                onClick={() => setDuration(d.value)}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Reason <span className={styles.req}>*</span></label>
          <select
            className={styles.select}
            value={reason}
            onChange={e => setReason(e.target.value)}
          >
            <option value="">Select a reason</option>
            {PAUSE_REASONS.map(r => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Notes <span className={styles.optional}>(optional)</span></label>
          <textarea
            className={styles.textarea}
            placeholder="Any additional context..."
            value={notes}
            onChange={e => setNotes(e.target.value)}
            rows={3}
          />
        </div>

        <div className={styles.actions}>
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button variant="primary" disabled={!canSubmit} onClick={() => setStep('confirm')}>
            Continue
          </Button>
        </div>
      </div>
    </Modal>
  );
}
