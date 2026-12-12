import { educations } from "@/data/educationInfo";
import { personalInfo } from "@/data/personalInfo";
import Band, { sectionHeadingClass } from "../Section";

/** On wide screens the portrait rises into the projects band above it. */
export default function AboutSection() {
  return (
    <Band id="about" className="relative">
      <div className="grid gap-x-16 gap-y-12 lg:grid-cols-12">
        <img
          src={personalInfo.image}
          alt={personalInfo.name}
          width={512}
          height={768}
          loading="lazy"
          decoding="async"
          className="w-full max-w-sm rounded-lg object-cover shadow-[0_40px_80px_-24px_rgb(0_0_0/0.9)] lg:col-span-4 lg:-mt-52 lg:max-h-[calc(100svh-7rem)] lg:max-w-none lg:self-start"
        />
        <div className="lg:col-span-8">
          <h2 className={sectionHeadingClass}>About me</h2>
          <p className="mt-8 max-w-[22ch] text-balance text-2xl font-semibold leading-tight tracking-tight text-star md:text-4xl">
            I grew up drawing, studied art, then fell for code.
          </p>
          <div className="mt-8 max-w-[62ch] space-y-4 text-pretty text-lg leading-relaxed text-foreground/85">
            <p>
              Hi, I'm Anna, a full-stack developer in Ottawa. I bring design and technology together to build websites that are both beautiful and practical.
            </p>
            <p>
              I've worked with small businesses, independent professionals and national organizations. I care about the details, from how a website feels on a phone to how easily its owner can manage it.
            </p>
            <p>
              When I'm not coding, you'll probably find me somewhere in the Canadian mountains. That's where my logo gets its inspiration.
            </p>
          </div>

          <h3 className="mt-12 text-xl font-bold tracking-tight text-foreground">Education</h3>
          <ul className="mt-5 grid divide-y divide-border sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            {educations.map((edu) => (
              <li key={edu.institution} className="py-6 first:pt-0 last:pb-0 sm:py-0 sm:first:pr-8 sm:last:pl-8">
                <p className="font-medium text-foreground">
                  {edu.degree}, {edu.period}
                </p>
                <p className="mt-1 text-pretty leading-relaxed text-muted-foreground">
                  {[edu.institution].join(". ")}.
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Band>
  );
}
