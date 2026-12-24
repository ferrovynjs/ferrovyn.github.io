import { SiGithub } from "react-icons/si";
import { SealDemo } from "@/components/seal-demo";
import { SplitHero } from "@/components/split-hero";
import { CodeSample } from "@/components/code-sample";
import { BOT, INSTALL, WEBHOOK } from "@/components/samples";
import { asset, links } from "@/components/links";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>

      <header className="bar">
        <a href="./" className="wordmark">
          ferrovyn<span>.js</span>
        </a>
        <nav aria-label="Main">
          <a href="#seal">How it works</a>
          <a href="#start">Get started</a>
          <a href={links.github} aria-label="GitHub" className="icon">
            <SiGithub size={20} aria-hidden />
          </a>
        </nav>
      </header>

      <main id="main">
        <SplitHero />
        <SealDemo />

        <section id="start" className="today">
          <div className="wrap today-grid">
            <div className="today-copy">
              <h2>Run your first bot</h2>
              <p>You need Node 18 or newer.</p>
              <ol>
                <li>
                  In the <a href={links.applications}>Developer Portal</a>, create an application,
                  add a bot to it, and copy the bot’s token.
                </li>
                <li>
                  In a new folder, run the setup commands and save the script as bot.js. Put the token in
                  FERROVYN_BOT_TOKEN, then run node bot.js.
                </li>
                <li>
                  Once the bot has connected, open Server settings, then Bots, on a server you own.
                  Add the bot by its username and send /ping.
                </li>
              </ol>
              <p>
                The first run creates bot-keys.json, which holds the bot’s own keys. Keep that file
                private and don’t lose it: the bot needs the same keys every time it logs in.
              </p>
            </div>
            <div className="samples">
              <CodeSample title="Terminal" code={INSTALL} />
              <CodeSample title="bot.js" code={BOT} />
            </div>
          </div>

          <div id="webhooks" className="wrap today-grid webhooks">
            <div className="today-copy">
              <h2>Only need to post? Use a webhook</h2>
              <p>
                A script that only sends messages doesn’t need a bot. In Ferrovyn, open a channel you
                manage, choose Edit channel, then Webhooks, and copy the URL. This script needs
                Node 18 or newer and no packages.
              </p>
              <p>
                Webhook posts are the one exception to everything above. Your script sends plain
                text, so the server can read it, and the app marks each post as not encrypted.
              </p>
            </div>
            <CodeSample title="announce.js" code={WEBHOOK} />
          </div>

          <div className="wrap status">
            <div className="status-head">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset("/vyrn/vyrn-emblem.svg")} alt="" width={88} height={88} />
              <h2>Where things stand</h2>
            </div>
            <dl>
              <div>
                <dt>ferrovyn.js</dt>
                <dd>
                  Released. <a href={links.npm}>Get it from npm</a> or{" "}
                  <a href={links.releases}>see what’s in each release</a>.
                </dd>
              </div>
              <div>
                <dt>Webhooks</dt>
                <dd>
                  Ready. Up to 10 in each channel, 30 posts a minute each.
                </dd>
              </div>
              <div>
                <dt>Apps and sign-in</dt>
                <dd>
                  Ready. <a href={links.applications}>Create an application</a> to let people sign
                  in with Ferrovyn.
                </dd>
              </div>
              <div>
                <dt>Documentation</dt>
                <dd>
                  <a href={links.readme}>Read the ferrovyn.js guide</a>, copy from the{" "}
                  <a href={links.examples}>example bots</a>, or see the{" "}
                  <a href={links.docs}>Ferrovyn developer docs</a>, which use the Rust SDK.
                </dd>
              </div>
            </dl>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <p>
            An official <a href={links.ferrovyn}>Ferrovyn</a> developer project.
          </p>
          <a href={links.github}>GitHub</a>
        </div>
      </footer>
    </>
  );
}
