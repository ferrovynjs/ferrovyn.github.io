"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CodeSample({ title, code }: { title: string; code: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // The browser said no. The code can still be selected by hand.
    }
  }

  return (
    <figure className="code">
      <figcaption>
        {title}
        <button type="button" onClick={copy} aria-label={`Copy ${title}`}>
          {copied ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
          <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
        </button>
      </figcaption>
      <pre tabIndex={0}>
        <code>
          {code.split(/("[^"\n]*")/).map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))}
        </code>
      </pre>
    </figure>
  );
}
