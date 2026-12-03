import { cn } from '@/lib/utils';
import { type ImgHTMLAttributes } from 'react';

export default function AppLogoIcon({ className, ...props }: ImgHTMLAttributes<HTMLImageElement>) {
    return <img {...props} alt="Urban Bicycle Rental" className={cn('dark:invert', className)} src="/urban-bicycle-logo.png" />;
}
