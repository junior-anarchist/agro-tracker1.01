export * from './api/index.js';
export * from './web/index.js';

export type UserRole = 'farmer' | 'expert' | 'admin';

export type SubscriptionTier = 'free' | 'premium';

export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  role: UserRole;
  subscriptionTier: SubscriptionTier;
  createdAt: Date;
  updatedAt: Date;
}
