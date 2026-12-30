'use client';

import { Symbol } from '@/components/ui/symbol';
import { cn } from '@/lib/utils';
import { Dialog as Primitive } from 'radix-ui';
import type * as React from 'react';

const Dialog = Primitive.Root;
const DialogDescription = Primitive.Description;

function DialogContent({
  className,
  title,
  children,
  ...props
}: React.ComponentProps<typeof Primitive.Content> & { title: string }) {
  return (
    <Primitive.Portal>
      <Primitive.Overlay className="data-[state=closed]:animate-out data-[state=closed]:fade-out data-[state=open]:animate-in data-[state=open]:fade-in fixed inset-0 z-40 bg-black/40 backdrop-blur-sm" />
      <Primitive.Content
        className={cn(
          'bg-card data-[state=closed]:animate-out data-[state=closed]:fade-out data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in data-[state=open]:zoom-in-95 fixed top-1/2 left-1/2 z-50 flex max-h-[85dvh] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 flex-col gap-4 rounded-lg p-6 shadow-2xl',
          className
        )}
        {...props}>
        <div className="flex items-center justify-between gap-4">
          <Primitive.Title className="font-serif text-2xl font-bold">{title}</Primitive.Title>
          <Primitive.Close aria-label="Close" className="cursor-pointer rounded-full p-1">
            <Symbol name="close" />
          </Primitive.Close>
        </div>
        {children}
      </Primitive.Content>
    </Primitive.Portal>
  );
}

export { Dialog, DialogContent, DialogDescription };
