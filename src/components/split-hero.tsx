"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { Lock } from "lucide-react";
import { asset, links } from "./links";

const CHAT = [
  { who: "Ada", text: "/roll sides:20" },
  { who: "Rollo", bot: true, text: "Ada rolled 17 out of 20" },
  { who: "Ben", text: "ok that was luck, my turn" },
  { who: "Ada", text: "/poll Game night on Friday?" },
  { who: "Rollo", bot: true, text: "Poll open until 6 pm. Vote below" },
];

const LEAD =
  "ferrovyn.js will be the JavaScript library for Ferrovyn, the end-to-end encrypted chat app. Your bot holds its own keys, so only the channel can read what it says.";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

/** Stand-in ciphertext, the same on every render so the static page matches. */
function sealed(text: string, seed: number) {
  let n = seed * 2654435761;
  return Array.from(text, () => {
    n = Math.imul(n ^ (n >>> 15), 2246822507) + 1831565813;
    return GLYPHS[(n >>> 13) % 64];
  }).join("");
}

function Face({ secret }: { secret?: boolean }) {
  const show = (text: string, seed: number) => (secret ? sealed(text, seed) : text);
  const Title = secret ? "p" : "h1";
  return (
    <div className={secret ? "face face-sealed" : "face face-plain"} aria-hidden={secret} inert={secret}>
      <div className="wrap face-grid">
        <div>
          <Title className="title">
            {["Build bots", "our server", "can’t read"].map((line, i) => (
              <span key={line}>{show(line, i + 1)} </span>
            ))}
          </Title>
          <p className="lead">
            {/* The readable text sets the size on both sides, so the lines meet at the seam. */}
            <span className={secret ? "ghost" : undefined}>{LEAD}</span>
            {secret && <span className="over">{sealed(LEAD, 9)}</span>}
          </p>
          <p className="actions">
            <a href={links.docs} className="button">
              {show("Read the developer docs", 11)}
            </a>
            <a href={links.library}>{show("Follow the build", 12)}</a>
          </p>
        </div>

        <ul className="chat">
          {CHAT.map((m, i) => (
            <li key={m.text}>
              <span className="who">
                {m.bot && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={asset("/vyrn/vyrn-emblem.svg")} alt="" width={22} height={22} />
                )}
                {m.who}
                {m.bot && <small>bot</small>}
              </span>
              <span className="said">{show(m.text, i + 20)}</span>
            </li>
          ))}
        </ul>
      </div>
      <p className="caption">{secret ? "What our server stores" : "What the channel sees"}</p>
    </div>
  );
}

const REST = 66;

export function SplitHero() {
  const box = useRef<HTMLElement>(null);
  const [seam, setSeam] = useState<number | null>(null);
  const at = seam ?? REST;

  const place = (value: number) => setSeam(Math.round(Math.min(97, Math.max(3, value))));
  const stacked = () => window.matchMedia("(max-width: 860px)").matches;

  function drag(e: PointerEvent<HTMLDivElement>) {
    if (!e.currentTarget.hasPointerCapture(e.pointerId) || !box.current) return;
    const r = box.current.getBoundingClientRect();
    place(
      stacked()
        ? ((e.clientY - r.top) / r.height) * 100
        : ((e.clientX - r.left) / r.width) * 100,
    );
  }

  function keys(e: KeyboardEvent) {
    const step = { ArrowLeft: -4, ArrowUp: -4, ArrowRight: 4, ArrowDown: 4, Home: -100, End: 100 }[e.key];
    if (!step) return;
    e.preventDefault();
    place(at + step);
  }

  return (
    <section
      ref={box}
      className="split"
      data-moved={seam !== null}
      style={seam === null ? undefined : ({ "--seam": `${seam}%` } as CSSProperties)}
    >
      <Face />
      <Face secret />
      <div
        className="seam"
        role="slider"
        tabIndex={0}
        aria-label="Compare what the channel sees with what the server stores"
        aria-valuemin={3}
        aria-valuemax={97}
        aria-valuenow={at}
        aria-valuetext={`${at}% readable`}
        onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
        onPointerMove={drag}
        onKeyDown={keys}
      >
        <span className="knob">
          <Lock size={18} aria-hidden />
        </span>
      </div>
    </section>
  );
}
