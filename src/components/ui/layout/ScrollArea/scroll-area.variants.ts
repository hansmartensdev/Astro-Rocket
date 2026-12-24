import { cva, type VariantProps } from 'class-variance-authority';

/** The fades are a mask driven by the box's own scroll position (velocity-scroll-fade-*
 * in global.css), so they need no script and vanish where the browser lacks
 * scroll-driven animations. */
export const scrollAreaVariants = cva(
  [
    'relative overscroll-contain rounded-[var(--theme-radius-md)]',
    '[scrollbar-width:thin] [scrollbar-color:var(--color-border-strong)_transparent]',
    'focus-visible:ring-ring focus-visible:ring-2 focus-visible:outline-none',
  ],
  {
    variants: {
      orientation: {
        vertical: 'overflow-y-auto overflow-x-hidden',
        horizontal: 'overflow-x-auto overflow-y-hidden',
        both: 'overflow-auto',
      },
      fade: { true: '', false: '' },
    },
    compoundVariants: [
      { orientation: 'vertical', fade: true, class: 'velocity-scroll-fade-y' },
      { orientation: 'horizontal', fade: true, class: 'velocity-scroll-fade-x' },
    ],
    defaultVariants: { orientation: 'vertical', fade: true },
  }
);

export type ScrollAreaVariants = VariantProps<typeof scrollAreaVariants>;
