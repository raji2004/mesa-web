'use client';

import { Button } from '@/components/ui/button';
import { themeOptions } from '@/lib/options/settings.options';
import { useTheme } from 'next-themes';
import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

export function ThemePicker() {
  const { theme, setTheme } = useTheme();
  // The stored choice is unknown on the server, so highlight it only in the browser.
  const inBrowser = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );

  return (
    <div role="group" aria-label="Theme" className="flex gap-2">
      {themeOptions.map(({ label, value }) => {
        const on = inBrowser && theme === value;
        return (
          <Button
            key={value}
            variant={on ? 'tonal' : 'outline'}
            size="sm"
            aria-pressed={on}
            onClick={() => setTheme(value)}>
            {label}
          </Button>
        );
      })}
    </div>
  );
}
