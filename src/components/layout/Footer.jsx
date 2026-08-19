import { profile } from "../../data/profile.js";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-6 text-center text-sm text-inkSoft">
        <p>
          © {new Date().getFullYear()} {profile.fullName}. Tous droits réservés.
        </p>
        <p>Conçu et développé avec React, Tailwind CSS et Framer Motion.</p>
      </div>
    </footer>
  );
}
