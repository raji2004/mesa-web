import { Symbol } from '@/components/ui/symbol';
import { cn } from '@/lib/utils';
import type { FoodImageProps } from '@/types/layout-types';
import Image from 'next/image';

export function FoodImage({ source, alt, className }: FoodImageProps) {
  return (
    <div
      className={cn(
        'bg-surface-container-highest relative flex items-center justify-center overflow-hidden',
        className
      )}>
      {source ? (
        // Cloudinary already sizes and compresses, so Next does not do it again.
        <Image src={source} alt={alt} fill unoptimized className="object-cover" />
      ) : (
        <Symbol name="restaurant" size={40} className="text-outline/40" />
      )}
    </div>
  );
}
