import { useState } from "react";
import { motion } from "framer-motion";

// Controlled input/textarea with a floating label that animates on focus or when filled.
export default function FormField({ label, name, type = "text", as = "input", value, onChange, required = true }) {
  const [focused, setFocused] = useState(false);
  const floated = focused || value.length > 0;
  const Field = as === "textarea" ? "textarea" : "input";

  return (
    <div className="relative">
      <Field
        id={name}
        name={name}
        type={as === "input" ? type : undefined}
        rows={as === "textarea" ? 5 : undefined}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        required={required}
        className="peer w-full resize-none rounded-xl border border-border bg-surface px-4 pb-2.5 pt-6 text-sm text-ink outline-none transition-colors focus:border-accent"
      />
      <motion.label
        htmlFor={name}
        initial={false}
        animate={{
          top: floated ? "0.55rem" : "50%",
          y: floated ? 0 : "-50%",
          fontSize: floated ? "0.7rem" : "0.875rem",
          color: focused ? "var(--color-accent)" : "var(--color-ink-soft)",
        }}
        transition={{ duration: 0.18 }}
        className="pointer-events-none absolute left-4 origin-left font-medium"
      >
        {label}
      </motion.label>
    </div>
  );
}
