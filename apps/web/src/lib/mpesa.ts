'use client';

import { useMutation } from '@tanstack/react-query';
import { api } from './api';

interface StkPushRequest {
  amount: number;
  phoneNumber: string;
  accountReference: string;
  transactionDesc?: string;
}

interface StkPushResponse {
  success: boolean;
  checkoutRequestId?: string;
  message: string;
}

interface PaymentStatus {
  success: boolean;
  status?: 'PENDING' | 'COMPLETED' | 'FAILED' | 'CANCELLED';
  resultCode?: number;
  resultDesc?: string;
}

export function useMpesaPayment() {
  const initiatePayment = useMutation({
    mutationFn: async (data: StkPushRequest): Promise<StkPushResponse> => {
      const response = await api.post<StkPushResponse>('/mpesa/stk-push', data);
      return response.data;
    },
  });

  const queryPayment = useMutation({
    mutationFn: async (checkoutRequestId: string): Promise<PaymentStatus> => {
      const response = await api.post<PaymentStatus>('/mpesa/stk-query', {
        checkoutRequestId,
      });
      return response.data;
    },
  });

  const getTransaction = useMutation({
    mutationFn: async (checkoutRequestId: string) => {
      const response = await api.get(`/mpesa/transaction/${checkoutRequestId}`, {
        params: { checkoutRequestId },
      });
      return response.data;
    },
  });

  return {
    initiatePayment,
    queryPayment,
    getTransaction,
  };
}

export function formatMpesaPhoneNumber(phone: string): string {
  let normalized = phone.replace(/[^0-9]/g, '');
  
  if (normalized.startsWith('0')) {
    normalized = '254' + normalized.slice(1);
  } else if (!normalized.startsWith('254')) {
    normalized = '254' + normalized;
  }
  
  return normalized;
}

export function validateMpesaPhone(phone: string): boolean {
  const normalized = formatMpesaPhoneNumber(phone);
  return /^254[1-9][0-9]{8}$/.test(normalized);
}

export const MPESA_AMOUNT_LIMITS = {
  MIN: 1,
  MAX: 150000,
  STK_MIN: 1,
  STK_MAX: 150000,
} as const;

export function validateAmount(amount: number): { valid: boolean; error?: string } {
  if (amount < MPESA_AMOUNT_LIMITS.MIN) {
    return { valid: false, error: `Minimum amount is KES ${MPESA_AMOUNT_LIMITS.MIN}` };
  }
  if (amount > MPESA_AMOUNT_LIMITS.MAX) {
    return { valid: false, error: `Maximum amount is KES ${MPESA_AMOUNT_LIMITS.MAX}` };
  }
  return { valid: true };
}
