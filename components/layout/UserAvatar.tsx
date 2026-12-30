import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Symbol } from '@/components/ui/symbol';
import { coverUrl } from '@/lib/images';
import { cn } from '@/lib/utils';
import type { UserAvatarProps } from '@/types/layout-types';

/** Without a photo it shows the design's blue default-user avatar. */
export function UserAvatar({ name, source, className }: UserAvatarProps) {
  return (
    <Avatar className={cn('size-10', className)}>
      {/* Through Cloudinary so formats browsers cannot show, like HEIC, are converted. */}
      <AvatarImage src={source && coverUrl({ type: 'image', url: source }, 300)} alt={name} />
      <AvatarFallback className="bg-avatar text-avatar-foreground">
        <Symbol name="person" fill className="size-3/4" />
      </AvatarFallback>
    </Avatar>
  );
}
