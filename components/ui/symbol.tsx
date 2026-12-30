import { SYMBOLS } from '@/components/ui/symbols';
import { cn } from '@/lib/utils';

type Base = keyof typeof SYMBOLS;
/** `restaurant_menu` is the legacy ligature for the `local_dining` glyph. */
type SymbolName = Exclude<Base, `${string}-fill`> | 'restaurant_menu';

/** Material Symbols icon, same names as in the design. Takes the surrounding text color. */
function Symbol({
  name,
  size = 24,
  fill = false,
  className,
}: {
  name: SymbolName;
  size?: number;
  fill?: boolean;
  className?: string;
}) {
  const base = name === 'restaurant_menu' ? 'local_dining' : name;
  const filled = `${base}-fill`;
  const key = (fill && filled in SYMBOLS ? filled : base) as Base;
  return (
    <svg
      aria-hidden
      width={size}
      height={size}
      viewBox="0 -960 960 960"
      fill="currentColor"
      className={cn('shrink-0', className)}>
      <path d={SYMBOLS[key]} />
    </svg>
  );
}

export { Symbol };
export type { SymbolName };
