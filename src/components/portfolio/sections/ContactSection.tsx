import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import { personalInfo } from "@/data/personalInfo";
import ContactForm from "../ContactForm";
import ContactRow from "../ContactRow";
import Band, { sectionHeadingClass } from "../Section";

/** On wide screens the form stands over the footer's mountains, so the page ends as one scene. */
export default function ContactSection() {
  return (
    <Band id="contact" className="relative z-10 pb-10 md:pb-12 lg:pb-0">
      <div className="grid gap-x-16 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className={sectionHeadingClass}>Let's talk</h2>
          <p className="mt-6 max-w-[34ch] text-xl leading-relaxed text-foreground">{personalInfo.contactNote}</p>
          <div className="mt-10 max-w-md border-b border-border">
            <ContactRow icon={Mail} label="Email" value={personalInfo.email} href={`mailto:${personalInfo.email}`} />
            <ContactRow
              icon={Linkedin}
              label="LinkedIn"
              value="linkedin.com/in/anna-nikiforova-ac"
              href={personalInfo.linkedin}
              external
            />
            <ContactRow icon={Github} label="GitHub" value="github.com/Camperkunz" href={personalInfo.github} external />
            <ContactRow icon={MapPin} label="Location" value={personalInfo.address} />
          </div>
        </div>
        <div className="band band-mist rounded-lg p-6 shadow-[0_40px_80px_-24px_rgb(0_0_0/0.9)] sm:p-9 lg:col-span-7 lg:-mb-20 lg:self-start">
          <ContactForm />
        </div>
      </div>
    </Band>
  );
}
