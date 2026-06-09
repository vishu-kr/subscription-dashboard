import { createSlice } from '@reduxjs/toolkit';
import { INITIAL_SUBSCRIPTION, BILLING_HISTORY } from '../../data/mockData';
import { addDays } from '../../utils/helpers';

const initialState = {
  subscription: INITIAL_SUBSCRIPTION,
  billingHistory: BILLING_HISTORY,
  loading: false,
};


const subscriptionSlice = createSlice({
  name: 'subscription',
  initialState,
  reducers: {
    changePlan(state, action) {
      const { planId, billingCycle } = action.payload;
      state.subscription.planId = planId;
      state.subscription.billingCycle = billingCycle;
      state.subscription.status = 'active';
    },
    pauseSubscription(state, action) {
      const { duration, reason, notes } = action.payload;
      const pausedUntil = addDays(new Date().toISOString().split('T')[0], duration);
      state.subscription.status = 'paused';
      state.subscription.pausedUntil = pausedUntil;
      state.subscription.pauseReason = reason;
      state.subscription.pauseNotes = notes;
    },
    resumeSubscription(state) {
      state.subscription.status = 'active';
      state.subscription.pausedUntil = null;
      state.subscription.pauseReason = null;
      state.subscription.pauseNotes = null;
    },
    cancelSubscription(state) {
      state.subscription.status = 'cancelled';
      state.subscription.cancelledAt = new Date().toISOString().split('T')[0];
    },
    reactivateSubscription(state) {
      state.subscription.status = 'active';
      state.subscription.cancelledAt = null;
      state.subscription.pausedUntil = null;
    },
    retryPayment(state) {
      state.subscription.status = 'active';
    },
    setBillingCycle(state, action) {
      state.subscription.billingCycle = action.payload;
    },
    setStatus(state, action) {
      state.subscription.status = action.payload;
    },
  },
});

export const {
  changePlan,
  pauseSubscription,
  resumeSubscription,
  cancelSubscription,
  reactivateSubscription,
  retryPayment,
  setStatus,
} = subscriptionSlice.actions;

export default subscriptionSlice.reducer;
