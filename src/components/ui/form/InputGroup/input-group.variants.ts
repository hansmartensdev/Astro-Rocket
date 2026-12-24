import { cva, type VariantProps } from 'class-variance-authority';

export const inputGroupVariants = cva(
  [
    'flex w-full items-center gap-2 rounded-lg border bg-background border-border',
    'transition-colors duration-(--transition-fast)',
    'focus-within:ring-2 focus-within:ring-ring',
    'has-[input:disabled]:opacity-50',
    'has-[input:user-invalid]:border-destructive',
  ],
  {
    variants: {
      size: {
        sm: 'h-8 px-2.5 text-sm',
        md: 'h-10 px-3 text-sm',
        lg: 'h-12 px-4 text-base',
      },
    },
    defaultVariants: { size: 'md' },
  }
);

export type InputGroupVariants = VariantProps<typeof inputGroupVariants>;
