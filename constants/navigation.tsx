
import React from 'react';
import { Icon } from '../components/Icon';
import type { User } from '../types';

export interface NavLink {
  path: string;
  label: string;
  icon: React.ReactNode;
  adminOnly?: boolean;
}

export const NAV_LINKS: NavLink[] = [
  { path: '/home', label: 'Home', icon: <Icon name="home" /> },
  { path: '/products', label: 'Products', icon: <Icon name="grid" /> },
  { path: '/pricing', label: 'Pricing', icon: <Icon name="diamond" /> },
  { path: '/referrals', label: 'Referrals', icon: <Icon name="users" /> },
  { path: '/support', label: 'Support', icon: <Icon name="help" /> },
  { path: '/profile', label: 'Profile', icon: <Icon name="user" /> },
  { path: '/admin', label: 'Admin Panel', icon: <Icon name="shield" />, adminOnly: true },
];

export const getVisibleNavLinks = (user: User | null): NavLink[] => {
    if (!user) return [];
    if (user.role === 'admin') {
        return NAV_LINKS;
    }
    return NAV_LINKS.filter(link => !link.adminOnly);
}
