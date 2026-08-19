import { useState } from "react";
import { motion } from "framer-motion";
import { FiMail, FiGithub, FiLinkedin, FiSend } from "react-icons/fi";
import SectionTitle from "../ui/SectionTitle.jsx";
import RevealOnScroll from "../ui/RevealOnScroll.jsx";
import FormField from "../ui/FormField.jsx";
import { profile } from "../../data/profile.js";

const SOCIAL_LINKS = [
  { icon: FiMail, label: "Email", href: profile.socials.email },
  { icon: FiLinkedin, label: "LinkedIn", href: profile.socials.linkedin },
  { icon: FiGithub, label: "GitHub", href: profile.socials.github },
];

const EMPTY_FORM = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [sent, setSent] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    // No backend wired up yet: opens the mail client pre-filled with the message.
    const subject = encodeURIComponent(`Message de ${form.name} — Portfolio`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `${profile.socials.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setForm(EMPTY_FORM);
  }

  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle
          eyebrow="Contact"
          title="Discutons de votre projet"
          description="Une question, une opportunité, un projet en tête ? Écrivez-moi."
        />

        <div className="grid grid-cols-1 gap-10 md:grid-cols-[0.9fr_1.1fr]">
          <RevealOnScroll direction="right">
            <p className="text-inkSoft">
              N'hésitez pas à me contacter directement par email ou via mes réseaux — je réponds
              rapidement.
            </p>
            <ul className="mt-6 space-y-3">
              {SOCIAL_LINKS.map(({ icon: Icon, label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="group flex items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    <Icon className="h-5 w-5 text-accent transition-transform group-hover:scale-110" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </RevealOnScroll>

          <RevealOnScroll direction="left" delay={0.1}>
            <form onSubmit={handleSubmit} className="space-y-5">
              <FormField label="Nom" name="name" value={form.name} onChange={handleChange} />
              <FormField
                label="Email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
              />
              <FormField
                label="Message"
                name="message"
                as="textarea"
                value={form.message}
                onChange={handleChange}
              />

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-glow"
              >
                <FiSend className="h-4 w-4" />
                Envoyer le message
              </motion.button>

              {sent && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-sm font-medium text-accent2"
                >
                  Votre client mail va s'ouvrir pour finaliser l'envoi. Merci !
                </motion.p>
              )}
            </form>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
