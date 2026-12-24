import { cva, type VariantProps } from 'class-variance-authority';

/** Children keep their own look; the group squares the inner corners and
 * overlaps the shared border, and the focused child is raised above its neighbours. */
export const buttonGroupVariants = cva('inline-flex isolate [&>*:focus-visible]:z-10 [&>*:hover]:z-[1]', {
  variants: {
    orientation: {
      horizontal: [
        'flex-row',
        '[&>*:not(:first-child)]:rounded-l-none [&>*:not(:last-child)]:rounded-r-none',
        '[&>*:not(:first-child)]:-ml-px',
      ],
      vertical: [
        'flex-col',
        '[&>*:not(:first-child)]:rounded-t-none [&>*:not(:last-child)]:rounded-b-none',
        '[&>*:not(:first-child)]:-mt-px',
      ],
    },
  },
  defaultVariants: { orientation: 'horizontal' },
});

export type ButtonGroupVariants = VariantProps<typeof buttonGroupVariants>;
