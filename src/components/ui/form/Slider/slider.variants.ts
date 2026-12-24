import { cva, type VariantProps } from 'class-variance-authority';

/**
 * The track fills up to the thumb from --slider-fill (set by Slider's script),
 * in the brand colour. The thumb keeps a ring for keyboard focus.
 */
export const sliderVariants = cva(
  [
    'block w-full cursor-pointer appearance-none bg-transparent',
    'focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50',
    // Track
    '[&::-webkit-slider-runnable-track]:rounded-full',
    '[&::-webkit-slider-runnable-track]:bg-[linear-gradient(to_right,var(--color-brand-fill)_var(--slider-fill,0%),var(--color-border-strong)_var(--slider-fill,0%))]',
    '[&::-moz-range-track]:rounded-full [&::-moz-range-track]:bg-border-strong',
    '[&::-moz-range-progress]:rounded-full [&::-moz-range-progress]:bg-brand-fill',
    // Thumb
    '[&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full',
    '[&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-brand-fill [&::-webkit-slider-thumb]:bg-background',
    '[&::-webkit-slider-thumb]:shadow-sm [&::-webkit-slider-thumb]:transition-transform',
    'hover:[&::-webkit-slider-thumb]:scale-110 active:[&::-webkit-slider-thumb]:scale-110',
    'focus-visible:[&::-webkit-slider-thumb]:ring-2 focus-visible:[&::-webkit-slider-thumb]:ring-ring focus-visible:[&::-webkit-slider-thumb]:ring-offset-2 focus-visible:[&::-webkit-slider-thumb]:ring-offset-background',
    '[&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-brand-fill',
    '[&::-moz-range-thumb]:bg-background [&::-moz-range-thumb]:shadow-sm',
    'focus-visible:[&::-moz-range-thumb]:ring-2 focus-visible:[&::-moz-range-thumb]:ring-ring',
  ],
  {
    variants: {
      size: {
        sm: [
          'h-4',
          '[&::-webkit-slider-runnable-track]:h-1 [&::-moz-range-track]:h-1 [&::-moz-range-progress]:h-1',
          '[&::-webkit-slider-thumb]:-mt-1.5 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4',
          '[&::-moz-range-thumb]:h-3 [&::-moz-range-thumb]:w-3',
        ],
        md: [
          'h-5',
          '[&::-webkit-slider-runnable-track]:h-1.5 [&::-moz-range-track]:h-1.5 [&::-moz-range-progress]:h-1.5',
          '[&::-webkit-slider-thumb]:-mt-[7px] [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5',
          '[&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4',
        ],
      },
    },
    defaultVariants: { size: 'md' },
  }
);

export type SliderVariants = VariantProps<typeof sliderVariants>;
