import type { SymbolName } from '@/components/ui/symbol';
import type { ReactNode } from 'react';

export type ProvidersProps = { children: ReactNode };

export type EmptyStateProps = { message: string };

export type FieldErrorProps = { message?: string };

export type QueryStateProps = { error?: string; isPending: boolean; empty?: string };

export type FoodImageProps = { source?: string; alt: string; className?: string };

export type UserAvatarProps = { name: string; source?: string; className?: string };

export type NavItem = { href: string; label: string; icon: SymbolName };

export type BrandHeaderProps = { className?: string };

export type RevealProps = { children: ReactNode; delay?: number; className?: string };
