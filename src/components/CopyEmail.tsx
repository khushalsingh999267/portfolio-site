import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const reduce = useReducedMotion();
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };
  return (
    <motion.button
      type="button"
      onClick={copy}
      whileTap={reduce ? undefined : { scale: 0.97 }}
      transition={{ type: 'spring', damping: 15, stiffness: 400 }}
      className="inline-flex h-10 items-center gap-3 rounded-button bg-accent px-5 text-sm font-semibold text-on-accent"
    >
      <span className="mono">{email}</span>
      <span aria-live="polite" className="relative inline-block w-14 text-left text-xs opacity-90">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={copied ? 'y' : 'n'}
            initial={reduce ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
          >
            {copied ? 'Copied' : 'Copy'}
          </motion.span>
        </AnimatePresence>
      </span>
    </motion.button>
  );
}
