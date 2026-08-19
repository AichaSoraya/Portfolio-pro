import { FiMapPin, FiPhone, FiMail, FiBookOpen } from "react-icons/fi";
import RevealOnScroll from "../ui/RevealOnScroll.jsx";
import SectionTitle from "../ui/SectionTitle.jsx";
import { profile } from "../../data/profile.js";

const INFO_ITEMS = [
  { icon: FiBookOpen, label: "Université", value: profile.university },
  { icon: FiBookOpen, label: "Formation", value: profile.education },
  { icon: FiMapPin, label: "Adresse", value: profile.location },
  { icon: FiPhone, label: "Téléphone", value: profile.phone },
  { icon: FiMail, label: "Email", value: profile.email },
];

export default function About() {
  return (
    <section id="about" className="bg-surfaceAlt/40 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle
          eyebrow="À propos"
          title="Qui suis-je ?"
          description="Un aperçu de mon parcours et de ma formation."
        />

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          <RevealOnScroll direction="right">
            <p className="text-lg leading-relaxed text-inkSoft">{profile.bio}</p>
            <div className="mt-6 rounded-2xl border border-border bg-surface p-5">
              <p className="font-display text-sm font-semibold text-accent">Expérience</p>
              <p className="mt-1 text-sm text-inkSoft">{profile.internship}</p>
            </div>
          </RevealOnScroll>

          <RevealOnScroll direction="left" delay={0.1}>
            <ul className="space-y-4">
              {INFO_ITEMS.map(({ icon: Icon, label, value }) => (
                <li
                  key={label}
                  className="flex items-start gap-4 rounded-2xl border border-border bg-surface p-4"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-inkSoft">
                      {label}
                    </p>
                    <p className="text-sm font-medium text-ink">{value}</p>
                  </div>
                </li>
              ))}
            </ul>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
