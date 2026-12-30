'use client';

import { Symbol } from '@/components/ui/symbol';
import { Text } from '@/components/ui/text';
import type { ShareButtonProps } from '@/types/social-types';
import * as React from 'react';

/** The system share sheet where there is one, otherwise a copied link. */
export function ShareButton({ recipe, className }: ShareButtonProps) {
  const [copied, setCopied] = React.useState(false);

  const share = async () => {
    const url = `${window.location.origin}/recipe/${recipe.id}`;
    if (navigator.share) {
      // Closing the sheet rejects; that is not an error.
      await navigator.share({ title: recipe.title, url }).catch(() => undefined);
      return;
    }
    await navigator.clipboard.writeText(url);
    setCopied(true);
  };

  return (
    <button type="button" aria-label="Share" onClick={share} className={className}>
      <Symbol name={copied ? 'check' : 'send'} size={26} />
      {copied ? (
        <Text as="span" variant="caption">
          Link copied
        </Text>
      ) : null}
    </button>
  );
}
