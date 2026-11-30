/**
 * A project's gallery (`gallery` in a project's frontmatter), shown in the
 * project page's split hero by ProjectCarousel, as in Astro Rocket 2.7.
 *
 * A slide is a picture, or a self-hosted video with a poster picture. The
 * poster is the slide's picture until the visitor presses play: the video
 * loads nothing before then (`preload="none"`), so a video costs the page no
 * Lighthouse points.
 */
import type { ImageMetadata } from 'astro';

export interface GalleryImageSlide {
  src: ImageMetadata;
  alt: string;
}

export interface GalleryVideoSlide {
  /** A path to a video in `public/`, such as `/videos/demo.mp4`. */
  video: string;
  /** The picture shown before playback. */
  poster: ImageMetadata;
  alt: string;
}

export type GallerySlide = GalleryImageSlide | GalleryVideoSlide;

export function isVideoSlide(slide: GallerySlide): slide is GalleryVideoSlide {
  return 'video' in slide;
}
