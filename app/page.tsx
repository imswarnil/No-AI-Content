import Link from "next/link";
import Figure from "./components/Figure";
import Platforms from "./components/Platforms";
import Pulse from "./components/Pulse";
import Rules from "./components/Rules";
import Seal from "./components/Seal";
import Share from "./components/Share";
import Snippet from "./components/Snippet";
import StoryButton from "./components/StoryButton";
import { SceneBalance, SceneFlood, SceneWhy } from "./components/scenes";
import { IconArrowRight, IconChevron } from "./components/icons";
import { ONE_LINE, STYLES } from "@/lib/badge";

const FAQ: { q: string; a: string }[] = [
  {
    q: "Is NAC against AI?",
    a: "No. Using AI to fix grammar, tighten a sentence or test an idea is fine. NAC is against publishing whole posts that a machine wrote and calling them your own.",
  },
  {
    q: "Do you track my visitors?",
    a: "No. NAC records the domain the badge is on, what you wrote in the badge, when it was seen and how many times it was loaded. No IP addresses, no cookies, nothing about your visitors.",
  },
  {
    q: "Can NAC prove my writing is free of AI?",
    a: "No tool can. AI detectors often mark real human writing as machine-made. The stamp is a declaration you choose to make, not a verdict from a machine.",
  },
  {
    q: "Is it really free?",
    a: "Yes. NAC is free and open source under the MIT licence. Use this copy or run your own. You do not need an account.",
  },
  {
    q: "Where can I put the badge?",
    a: "Anywhere you can paste HTML: a sidebar, a footer, an about page or a byline.",
  },
];

export default function Home() {
  return (
    <>
      <div className="sw-wrap nac-open">
        <div className="nac-open-says">
          <h1 className="sw-display">Real writing by real humans.</h1>
          <p className="sw-lead">
            NAC is a stamp for sites written by a person. Paste one line of code and your readers
            know that the ideas and the words are yours.
          </p>
        </div>
        <div className="nac-open-seal">
          <Seal size={340} />
        </div>
        <div className="nac-open-act">
          <Snippet name="Paste this on your site" code={ONE_LINE} copyLabel="Copy the line">
            <Link className="sw-btn" href="/badge">
              Make it yours
            </Link>
            <StoryButton />
          </Snippet>
          <p className="sw-small">No account and no cost. Only your site is recorded, never your readers.</p>
        </div>
      </div>

      <section className="sw-section sw-section-ruled sw-wrap" id="how">
        <div className="nac-pair">
          <div>
            <div className="sw-head">
              <h2 className="sw-head-title">Three steps to the badge</h2>
            </div>
            <ol className="sw-steps">
              <li>
                <p className="sw-step-name">Choose a stamp</p>
                <p className="sw-step-says">
                  Nine styles. Add your name, where you write from and what you write about, or leave
                  it plain.
                </p>
              </li>
              <li>
                <p className="sw-step-name">Copy the line</p>
                <p className="sw-step-says">
                  The code is made as you choose. Nothing is stored until it is on your site.
                </p>
              </li>
              <li>
                <p className="sw-step-name">Paste it on your site</p>
                <p className="sw-step-says">
                  Your site joins the public roll the first time the badge loads, and stays there
                  while the badge does.
                </p>
                <p className="sw-btns">
                  <Link className="sw-btn" href="/badge">
                    Make your badge
                  </Link>
                </p>
              </li>
            </ol>
          </div>
          <div>
            <div className="sw-head">
              <h2 className="sw-head-title">Where to paste it</h2>
            </div>
            <Platforms />
          </div>
        </div>
      </section>

      <section className="sw-section sw-section-ruled sw-wrap" id="styles">
        <div className="sw-head">
          <h2 className="sw-head-title">Nine styles</h2>
          <span className="sw-head-says">Each one is the real badge. Press one to start from it.</span>
        </div>
        <ul className="sw-grid-3">
          {STYLES.map((s) => (
            <li key={s.key}>
              <Link className="sw-card" href={`/badge?style=${s.key}`}>
                {/* A sample inside a link: the badge's own link and button are switched off. */}
                <span className="nac-stage nac-stage-still" aria-hidden {...({ inert: "" } as object)}>
                  <Seal style={s.key} />
                </span>
                <span>
                  <strong className="sw-card-name">{s.name}</strong>
                  <span className="sw-card-line">{s.blurb}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="sw-section sw-section-ruled sw-wrap" id="why">
        <div className="sw-head">
          <h2 className="sw-head-title">Why it exists</h2>
          <Link className="sw-more" href="/manifesto">
            Read the manifesto <IconArrowRight className="sw-icon-sm" />
          </Link>
        </div>
        <div className="sw-grid-3">
          <article className="sw-stack sw-stack-3">
            <Figure>
              <SceneFlood />
            </Figure>
            <h3 className="sw-h3">Everything started to rhyme</h3>
            <p className="sw-quiet">
              Pages are made by the thousand, fluent and saying nothing. Words are no longer scarce.
              Somebody with something to say is.
            </p>
          </article>
          <article className="sw-stack sw-stack-3">
            <Figure>
              <SceneWhy />
            </Figure>
            <h3 className="sw-h3">I like AI. I just don&apos;t like AI-generated content</h3>
            <p className="sw-quiet">
              I use AI every day. It catches my typos and argues with my bad ideas. But a page that
              no person wrote feels like a letter nobody signed.
            </p>
          </article>
          <article className="sw-stack sw-stack-3">
            <Figure>
              <SceneBalance />
            </Figure>
            <h3 className="sw-h3">The line is not AI or no AI</h3>
            <p className="sw-quiet">
              Use it to sharpen a sentence, and keep the thinking. If you took the AI&apos;s part
              out and your post was gone, it was never really yours.
            </p>
          </article>
        </div>
      </section>

      <section className="sw-section sw-section-ruled sw-wrap" id="rules">
        <div className="sw-head">
          <h2 className="sw-head-title">Does your site qualify?</h2>
          <Link className="sw-more" href="/eligibility">
            All the rules <IconArrowRight className="sw-icon-sm" />
          </Link>
        </div>
        <Rules first={3} as="h3" />
      </section>

      <section className="sw-section sw-section-ruled sw-wrap" id="questions">
        <div className="nac-pair nac-pair-side">
          <h2 className="sw-h2">Before you paste it</h2>
          <div>
            {FAQ.map((f) => (
              <details className="sw-fold" key={f.q}>
                <summary>
                  {f.q}
                  <IconChevron />
                </summary>
                <div>
                  <p>{f.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="sw-section sw-section-ruled sw-wrap">
        <div className="nac-pair">
          <Pulse />
          <Share />
        </div>
      </section>
    </>
  );
}
