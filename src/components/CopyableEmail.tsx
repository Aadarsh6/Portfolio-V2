import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import MagneticButton from "./Ui/MagneticButton";

function CopyableEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* Clipboard API can fail on non-HTTPS — mailto still works
         through the link itself. */
    }
  };

  return (
    <div className="relative">
      <MagneticButton
        href={`mailto:${email}`}
        strength={8}
        className="group inline-flex flex-wrap items-center gap-3 md:gap-4"
      >
        <span className="font-display text-[clamp(1.05rem,5.2vw,3.3rem)] font-semibold tracking-tight text-ink transition-colors duration-300 group-hover:text-accent [overflow-wrap:anywhere]">
          {email}
        </span>

        <span
          role="button"
          tabIndex={0}
          aria-label="Copy email address"
          onClick={(e) => {
            e.preventDefault(); // copy, don't open the mail client
            handleCopy();
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleCopy();
            }
          }}
          className="flex h-10 w-10 shrink-0 items-center justify-center border border-hairline text-ink/45 transition-colors duration-300 group-hover:border-accent/50 group-hover:text-accent md:h-12 md:w-12"
        >
          {copied ? <Check size={16} /> : <Copy size={15} />}
        </span>
      </MagneticButton>

      <AnimatePresence>
        {copied && (
          <motion.span
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.2 }}
            aria-live="polite"
            className="absolute -bottom-8 left-0 font-mono text-[11px] uppercase tracking-[0.22em] text-accent"
          >
            Copied to clipboard
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}

export default CopyableEmail;