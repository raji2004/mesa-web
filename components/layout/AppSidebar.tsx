'use client';

import { BrandHeader } from '@/components/layout/BrandHeader';
import { SidebarAccount } from '@/components/layout/SidebarAccount';
import { Symbol } from '@/components/ui/symbol';
import { Text } from '@/components/ui/text';
import { sidebarNavOptions } from '@/lib/options/nav.options';
import { cn } from '@/lib/utils';
import { motion } from 'motion/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Icon rail from `md`, labelled from `xl`. */
export function AppSidebar() {
  const pathname = usePathname();
  return (
    <aside className="border-outline-variant/30 bg-background fixed inset-y-0 left-0 z-20 hidden w-20 flex-col gap-6 border-r px-3 py-4 md:flex xl:w-60">
      <Link href="/explore" aria-label="Mesa home">
        <BrandHeader className="justify-center px-0 xl:justify-start xl:px-3 max-xl:[&>span]:hidden" />
      </Link>
      <nav aria-label="Main" className="flex flex-col gap-1">
        {sidebarNavOptions.map(({ href, label, icon }) => {
          const on = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              aria-label={label}
              aria-current={on ? 'page' : undefined}
              className={cn(
                'hover:bg-accent relative flex h-12 items-center justify-center gap-4 rounded-full px-3 transition-colors xl:justify-start',
                on && 'text-primary'
              )}>
              {on ? (
                <motion.span
                  layoutId="side-pill"
                  className="bg-primary-soft/50 absolute inset-0 rounded-full"
                />
              ) : null}
              <Symbol name={icon} fill={on} size={26} className="relative" />
              <Text as="span" className={cn('relative hidden xl:inline', on && 'font-bold')}>
                {label}
              </Text>
            </Link>
          );
        })}
      </nav>
      <SidebarAccount />
    </aside>
  );
}
