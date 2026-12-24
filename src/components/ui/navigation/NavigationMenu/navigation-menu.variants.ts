import { cva, type VariantProps } from 'class-variance-authority';

export const navigationTriggerVariants = cva(
  [
    'group inline-flex h-9 items-center gap-1 rounded-[var(--theme-radius-md)] px-3 text-sm font-medium transition-colors',
    'hover:bg-secondary hover:text-foreground aria-expanded:bg-secondary aria-expanded:text-foreground',
    'focus-visible:ring-ring focus-visible:ring-2 focus-visible:outline-none',
  ],
  {
    variants: {
      current: {
        true: 'text-foreground',
        false: 'text-foreground-muted',
      },
    },
    defaultVariants: { current: false },
  }
);

export type NavigationMenuVariants = VariantProps<typeof navigationTriggerVariants>;
