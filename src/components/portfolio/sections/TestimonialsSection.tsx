import { testimonials } from "@/data/testimonials";
import { imgSize } from "@/data/imageDimensions";
import Band, { sectionHeadingClass } from "../Section";

/** Only real reviews are shown: the section appears with the first screenshot. */
const reviews = testimonials.filter((item) => item.screenshot);

/**
 * Reviews are screenshots of real client messages, nothing else: no names,
 * avatars or star ratings under them.
 */
export default function TestimonialsSection() {
  if (reviews.length === 0) return null;

  return (
    <Band id="testimonials">
      <h2 className={sectionHeadingClass}>What clients say</h2>
      <ul className="mt-12 gap-8 sm:columns-2">
        {reviews.map((item) => {
          const size = imgSize(item.screenshot);
          return (
            <li key={item.id} className="mb-8 break-inside-avoid">
              <img
                src={item.screenshot}
                alt={item.text ?? "Message from a client"}
                width={size?.w}
                height={size?.h}
                loading="lazy"
                decoding="async"
                className="h-auto w-full rounded-lg"
              />
            </li>
          );
        })}
      </ul>
    </Band>
  );
}
