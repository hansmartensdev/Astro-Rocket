import { cva, type VariantProps } from 'class-variance-authority';

export const proseVariants = cva(
  [
    'prose max-w-none dark:prose-invert',
    'prose-headings:font-display prose-headings:font-bold',
    'prose-a:text-brand-600 hover:prose-a:text-brand-500 dark:prose-a:text-brand-400 dark:hover:prose-a:text-brand-300',
    'prose-code:before:content-none prose-code:after:content-none',
    '[&_:not(pre)>code]:rounded [&_:not(pre)>code]:bg-brand-50 [&_:not(pre)>code]:px-1 [&_:not(pre)>code]:py-0.5 [&_:not(pre)>code]:font-medium [&_:not(pre)>code]:text-brand-700',
    'dark:[&_:not(pre)>code]:bg-brand-900/30 dark:[&_:not(pre)>code]:text-brand-300',
    'prose-pre:border prose-pre:border-border',
  ],
  {
    variants: {
      size: {
        sm: 'prose-sm',
        md: 'prose-base',
        lg: 'prose-lg',
      },
    },
    defaultVariants: { size: 'md' },
  }
);

export type ProseVariants = VariantProps<typeof proseVariants>;
