import { SiGithub } from "react-icons/si";
import { SealDemo } from "@/components/seal-demo";
import { SplitHero } from "@/components/split-hero";
import { WebhookCode } from "@/components/webhook-code";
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
          <a href="#today">Use it today</a>
          <a href={links.github} aria-label="GitHub" className="icon">
            <SiGithub size={20} aria-hidden />
          </a>
        </nav>
      </header>

      <main id="main">
        <SplitHero />
        <SealDemo />

        <section id="today" className="today">
          <div className="wrap today-grid">
            <div className="today-copy">
              <h2>Post to a channel from Node today</h2>
              <p>
                The library isn’t out yet, but channel webhooks are. In Ferrovyn, open a
                channel you manage, choose Edit channel, then Webhooks, and copy the URL. This
                script needs Node 18 or newer and no packages.
              </p>
              <p>
                Webhook posts are the one exception to everything above. Your script sends plain
                text, so the server can read it, and the app marks each post as not encrypted.
              </p>
            </div>
            <WebhookCode />
          </div>

          <div className="wrap status">
            <div className="status-head">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset("/vyrn/vyrn-loading.svg")} alt="" width={88} height={88} />
              <h2>Where things stand</h2>
            </div>
            <dl>
              <div>
                <dt>ferrovyn.js</dt>
                <dd>
                  In development, and not on npm yet. <a href={links.library}>Watch the repository</a>{" "}
                  to hear about the first release.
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
                  <a href={links.docs}>Read the Ferrovyn developer docs</a>. The ferrovyn.js
                  reference will arrive with the first release.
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
