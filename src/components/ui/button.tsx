/**
 * Commercial Industrial Button Component
 *
 * Implements the precision engineered CTA system:
 * - Sharp, rectangular or 2px micro-chamfer geometry (no oversized rounded pills)
 * - Tactile mechanical hover states with controlled edge illumination
 * - Standardized commercial heights (48px primary, 44px standard, 38px compact)
 * - Single-line controls with strict whitespace-nowrap and truncation safety
 */

import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/src/lib/utils';

export const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center border font-display uppercase tracking-[0.14em] font-extrabold leading-none whitespace-nowrap transition-all duration-200 outline-none select-none focus-visible:ring-2 focus-visible:ring-primary disabled:pointer-events-none disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 cursor-pointer text-xs sm:text-sm",
  {
    variants: {
      variant: {
        default:
          'bg-primary text-white border-primary shadow-[0_2px_12px_rgba(200,16,18,0.35)] hover:bg-[#E5181B] hover:border-[#E5181B] hover:shadow-[0_4px_22px_rgba(200,16,18,0.6)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99] rounded-[2px]',
        outline:
          'border-[#303844] bg-transparent text-[#F4F4F2] hover:border-primary hover:text-white hover:bg-primary/[0.08] hover:-translate-y-0.5 active:translate-y-0 rounded-[2px]',
        secondary:
          'bg-[#161B22] text-[#F4F4F2] border-[#2A313C] hover:bg-[#202732] hover:border-primary/80 hover:text-white hover:-translate-y-0.5 active:translate-y-0 rounded-[2px]',
        ghost:
          'border-transparent hover:bg-white/[0.06] text-[#9DA3AF] hover:text-[#F4F4F2] rounded-[2px]',
        destructive:
          'bg-destructive text-white border-destructive hover:bg-[#70090A] rounded-[2px]',
        link: 'border-transparent text-primary underline-offset-4 hover:underline p-0 h-auto font-normal lowercase tracking-normal',
      },
      size: {
        default: 'h-11 gap-2.5 px-5 text-xs sm:text-[13px]',
        xs: 'h-8 gap-1.5 px-3 text-[0.6875rem] [&_svg]:size-3',
        sm: 'h-9 gap-2 px-3.5 text-xs [&_svg]:size-3.5',
        lg: 'h-12 sm:h-13 gap-2.5 px-6 sm:px-7 text-xs sm:text-sm',
        xl: 'h-13 sm:h-14 gap-3 px-8 text-sm sm:text-base tracking-[0.16em]',
        icon: 'size-10 sm:size-11',
        'icon-sm': 'size-8 sm:size-9 [&_svg]:size-3.5',
        'icon-lg': 'size-12 sm:size-13',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

/**
 * Button component providing standardized commercial CTA controls.
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  },
);

Button.displayName = 'Button';
