"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

const CODE = `const res = await fetch(process.env.FERROVYN_WEBHOOK, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    username: "Release bot",
    content: "**v2.4** is out",
  }),
});

if (!res.ok) throw new Error(await res.text());`;

export function WebhookCode() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // The browser said no. The code can still be selected by hand.
    }
  }

  return (
    <figure className="code">
      <figcaption>
        announce.mjs
        <button type="button" onClick={copy}>
          {copied ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
          <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
        </button>
      </figcaption>
      <pre tabIndex={0}>
        <code>
          {CODE.split(/("[^"\n]*")/).map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))}
        </code>
      </pre>
    </figure>
  );
}
