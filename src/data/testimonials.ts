/**
 * Client reviews: screenshots of real messages, shared with permission.
 *
 * BRAND PREVIEW: the slots stay empty until the real screenshots arrive.
 * For each one: crop and blur personal data, save it as /testimonials/<id>.webp,
 * add its size to imageDimensions.ts, and copy the message text into `text`,
 * which becomes the alt text (the screenshot alone is not readable by all).
 */
export interface Testimonial {
  id: string;
  /** Screenshot path; omitted while the slot is still empty. */
  screenshot?: string;
  /** The message as plain text, used as the screenshot's alt text. */
  text?: string;
}

export const testimonials: Testimonial[] = [{ id: "slot-1" }, { id: "slot-2" }, { id: "slot-3" }];
