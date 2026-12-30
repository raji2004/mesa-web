import type { NavItem } from '@/types/layout-types';

/** The desktop sidebar. */
export const sidebarNavOptions = [
  { href: '/explore', label: 'Home', icon: 'local_dining' },
  { href: '/search', label: 'Explore', icon: 'search' },
  { href: '/plan', label: 'Plan', icon: 'calendar_today' },
  { href: '/shopping', label: 'Shopping list', icon: 'shopping_cart' },
  { href: '/create', label: 'Create', icon: 'add_circle' },
] as const satisfies readonly NavItem[];

/** The phone's bottom bar. */
export const navOptions = [
  { href: '/explore', label: 'Home', icon: 'local_dining' },
  { href: '/search', label: 'Explore', icon: 'search' },
  { href: '/create', label: 'Create', icon: 'add_circle' },
  { href: '/plan', label: 'Plan', icon: 'calendar_today' },
  { href: '/profile', label: 'You', icon: 'person' },
] as const satisfies readonly NavItem[];
