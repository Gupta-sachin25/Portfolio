import { AnimatePresence, motion } from "framer-motion";
import { CheckIcon } from "./Icons";
import "./AcToast.css";

export function AcToast({ visible, onDismiss }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="ac-toast"
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 24, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          onClick={onDismiss}
        >
          <span className="ac-toast-badge" aria-hidden="true">
            <CheckIcon size={14} />
          </span>
          <div>
            <div className="ac-toast-title">Accepted ✓</div>
            <div className="ac-toast-meta">Verdict: 100% test cases passed</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
