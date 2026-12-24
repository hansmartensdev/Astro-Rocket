import { cva, type VariantProps } from 'class-variance-authority';

export const toggleVariants = cva(
  [
    'inline-flex items-center justify-center gap-1.5 font-medium transition-colors',
    'rounded-[var(--theme-radius-md)]',
    'focus-visible:ring-ring focus-visible:ring-2 focus-visible:outline-none',
    'disabled:pointer-events-none disabled:opacity-50',
    'text-foreground-secondary hover:bg-secondary hover:text-foreground',
    'aria-pressed:bg-secondary aria-pressed:text-foreground',
  ],
  {
    variants: {
      variant: {
        default: 'bg-transparent',
        outline: 'border-border border bg-transparent aria-pressed:border-border-strong',
      },
      size: {
        sm: 'h-8 px-2.5 text-xs',
        md: 'h-9 px-3 text-sm',
        lg: 'h-10 px-3.5 text-sm',
      },
      iconOnly: { true: 'px-0' },
    },
    compoundVariants: [
      { iconOnly: true, size: 'sm', class: 'w-8' },
      { iconOnly: true, size: 'md', class: 'w-9' },
      { iconOnly: true, size: 'lg', class: 'w-10' },
    ],
    defaultVariants: { variant: 'default', size: 'md' },
  }
);

export type ToggleVariants = VariantProps<typeof toggleVariants>;
