
import { ReactNode } from 'react';

export interface Category {
  id: string;
  name: string;
  icon: ReactNode;
  color: string;
  path: string;
}

export type NavItem = 'Home' | 'Course' | 'Wallet' | 'BloodBank' | 'Profile';
