import Link from "next/link";

export const metadata = {
  title: "Manifesto",
  description:
    "Why NAC exists: a badge for people who still put their own thoughts into their own words.",
};

/** Why this exists. One column of text and nothing beside it. */
export default function Manifesto() {
  return (
    <div className="sw-col">
      <header className="sw-hero">
        <h1 className="sw-hero-title">The web is worth writing for</h1>
        <p className="sw-hero-line">
          Why there is a badge for people who still put their own thoughts into their own words, and
          why it matters more every month.
        </p>
      </header>

      <article className="sw-prose">
        <p>
          We are not against AI. We use it every day: to catch a typo, tighten a clumsy sentence,
          argue against a weak idea. Used like that, it makes human writing better.
        </p>
        <p>
          What we are against is the quiet swap. A machine does the thinking and the writing, and then
          a person puts their name on it. That is not authorship. It is laundering, and it is drowning
          the open web in text that nobody really means.
        </p>
        <blockquote>
          <p>If you took the AI&apos;s part out and your post was gone, it was never really yours.</p>
        </blockquote>

        <h2>What changed</h2>
        <p>
          Anyone can now make a thousand polished, competent, forgettable articles before lunch.
          Content became endless and meaning became scarce. The scarce thing is no longer words. It is
          a person who has something to say, and the taste to say it well.
        </p>

        <h2>What NAC is</h2>
        <p>
          NAC is a small, honest badge that you add to your site with one line of code. It does not
          scan anything or prove anything. No detector can, and the ones that claim to often mark real
          human writing as machine-made. It is a declaration you choose to make, with a public list
          behind it so that readers can find people like you.
        </p>
        <ul>
          <li>A visible sign that a person is behind the words.</li>
          <li>A public list of writers, sorted by subject and place.</li>
          <li>Free and open source. It records your site, never your readers.</li>
        </ul>

        <h2>Why it matters</h2>
        <p>
          As the same AI prose fills every feed, trust becomes the whole game. A real voice, with a
          point of view, lived detail and the odd rough edge, is the rarest thing a reader can find.
          NAC helps them find yours, and it helps the writers who still care about the work to
          recognise each other.
        </p>
        <p>
          It is a small thing. But small, honest signs are how a healthier web gets built again, one
          page at a time.
        </p>
      </article>

      <section className="sw-section sw-section-ruled nac-below">
        <div className="sw-cta">
          <h2 className="sw-cta-title">If a human wrote it, say so</h2>
          <p className="sw-btns">
            <Link className="sw-btn sw-btn-ink" href="/badge">
              Make your badge
            </Link>
            <Link className="sw-btn" href="/browse">
              See who is on the roll
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
