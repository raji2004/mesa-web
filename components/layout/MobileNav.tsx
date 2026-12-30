'use client';

import { Symbol } from '@/components/ui/symbol';
import { Text } from '@/components/ui/text';
import { navOptions } from '@/lib/options/nav.options';
import { cn } from '@/lib/utils';
import { motion } from 'motion/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** The mobile app's bottom bar, below `md` only. */
export function MobileNav() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Main"
      className="border-outline-variant/20 bg-background fixed inset-x-0 bottom-0 z-20 flex justify-around border-t pt-3 pb-[max(env(safe-area-inset-bottom),12px)] md:hidden">
      {navOptions.map(({ href, label, icon }) => {
        const on = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            aria-current={on ? 'page' : undefined}
            className={cn(
              'flex flex-col items-center gap-1',
              on ? 'text-primary' : 'text-outline'
            )}>
            <span className="relative px-5 py-1">
              {on ? (
                <motion.span
                  layoutId="tab-pill"
                  className="bg-primary-fixed absolute inset-0 rounded-full"
                />
              ) : null}
              <Symbol name={icon} fill={on} className="relative" />
            </span>
            <Text as="span" variant="eyebrow">
              {label}
            </Text>
          </Link>
        );
      })}
    </nav>
  );
}
