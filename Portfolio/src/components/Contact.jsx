import { useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const EMAIL = "razvangorea7@gmail.com";
const linkCls = "inline-flex items-center gap-2 text-ink-muted hover:text-terracotta transition-colors";

function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable; the mailto link still works */
    }
  };

  return (
    <footer id="contact" className="border-t border-edge pt-12 pb-16">
      <h2 className="font-display text-2xl text-ink">Contact</h2>
      <p className="mt-4 text-ink-muted max-w-md">
        Open to graduate software engineering and applied AI roles in Dublin or remote.
      </p>
      <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1">
        <a href={`mailto:${EMAIL}`} className="text-ink underline underline-offset-4 hover:text-terracotta transition-colors">
          {EMAIL}
        </a>
        <button type="button" onClick={copyEmail} className="text-sm text-ink-muted hover:text-ink transition-colors" aria-live="polite">
          {copied ? "Copied" : "Copy"}
        </button>
      </p>
      <p className="mt-5 flex gap-6 text-sm">
        <a href="https://github.com/Razvan-Gorea" target="_blank" rel="noopener noreferrer" className={linkCls}>
          <FaGithub className="w-4 h-4" /> GitHub
        </a>
        <a href="https://www.linkedin.com/in/razvan-gorea-2a7219296/" target="_blank" rel="noopener noreferrer" className={linkCls}>
          <FaLinkedin className="w-4 h-4" /> LinkedIn
        </a>
      </p>
    </footer>
  );
}

export default Contact;
