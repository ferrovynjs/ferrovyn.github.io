"use client";

import { useEffect, useState } from "react";
import { makeKeys, open, seal, type Envelope, type Reader } from "./seal";

const NAMES = ["Ben", "Rollo", "Server"] as const;
type Name = (typeof NAMES)[number];

const LABEL: Record<Name, string> = { Ben: "Ben", Rollo: "Rollo, your bot", Server: "Our server" };

type Result = { envelope: Envelope; opened: Record<Name, string | null> };

export function SealDemo() {
  const [text, setText] = useState("The launch is Tuesday. Tell nobody.");
  const [bot, setBot] = useState(true);
  const [readers, setReaders] = useState<Record<Name, Reader>>();
  const [result, setResult] = useState<Result>();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    Promise.all(NAMES.map(async (name) => [name, { name, keys: await makeKeys() }] as const))
      .then((all) => setReaders(Object.fromEntries(all) as Record<Name, Reader>))
      .catch(() => setFailed(true));
  }, []);

  useEffect(() => {
    if (!readers) return;
    let stale = false;
    (async () => {
      const envelope = await seal(text, bot ? [readers.Ben, readers.Rollo] : [readers.Ben]);
      const opened = await Promise.all(NAMES.map((n) => open(envelope, readers[n])));
      if (!stale) setResult({ envelope, opened: { Ben: opened[0], Rollo: opened[1], Server: opened[2] } });
    })().catch(() => setFailed(true));
    return () => {
      stale = true;
    };
  }, [text, bot, readers]);

  return (
    <section id="seal" className="seal">
      <div className="wrap">
        <div className="seal-head">
          <h2>Seal a message yourself</h2>
          <p>
            Type something. Your browser encrypts it here, on this page, and then each reader tries
            to open it with their own key. A bot can read a channel only while it has been let in.
          </p>
        </div>

        <div className="seal-grid">
          <div className="write">
            <label htmlFor="message">Your message</label>
            <textarea
              id="message"
              rows={4}
              maxLength={140}
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <label className="switch">
              <input type="checkbox" checked={bot} onChange={(e) => setBot(e.target.checked)} />
              <span aria-hidden />
              Rollo can view this channel
            </label>
          </div>

          <div className="envelope">
            <h3>What gets sent</h3>
            {failed ? (
              <p>This browser can’t run the demo. Try a current version over https.</p>
            ) : (
              <dl aria-busy={!result}>
                <div>
                  <dt>ct</dt>
                  <dd>{result?.envelope.ct ?? "…"}</dd>
                </div>
                <div>
                  <dt>nonce</dt>
                  <dd>{result?.envelope.nonce ?? "…"}</dd>
                </div>
                {result?.envelope.keys.map((k) => (
                  <div key={k.recipient}>
                    <dt>key for {k.recipient}</dt>
                    <dd>{k.key}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>

        <ul className="readers">
          {NAMES.map((n) => {
            const got = result?.opened[n];
            return (
              <li key={n} data-open={got != null}>
                <h3>{LABEL[n]}</h3>
                <p>{!result ? "…" : got == null ? "Can’t open it. No key was made for this reader." : got || "(empty message)"}</p>
              </li>
            );
          })}
        </ul>

        <p className="fine">
          The demo uses AES-GCM and P-256, which every browser includes. Ferrovyn uses
          XChaCha20-Poly1305 and X25519, and signs every message. The server still sees who posted,
          where and when.
        </p>
      </div>
    </section>
  );
}
