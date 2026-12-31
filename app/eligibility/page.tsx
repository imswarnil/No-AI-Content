import Link from "next/link";
import Rules from "../components/Rules";

export const metadata = {
  title: "Who qualifies — No AI Content",
  description: "What counts as human-written, and which uses of AI are allowed.",
};

export default function Eligibility() {
  return (
    <div className="sw-wrap">
      <header className="sw-hero">
        <h1 className="sw-hero-title">What counts as human-written?</h1>
        <p className="sw-hero-line">
          Use AI to test your thinking and polish your words. Do not let it do the thinking and the
          writing for you.
        </p>
      </header>

      <p className="nac-thumb">
        <strong>The rule of thumb.</strong> If somebody took the AI&apos;s part out, your post should
        still be there.
      </p>

      <div className="nac-rules-all">
        <Rules />
      </div>

      <section className="sw-section sw-section-ruled nac-below">
        <div className="sw-cta">
          <h2 className="sw-cta-title">Does that sound like your site?</h2>
          <p className="sw-cta-line">
            Nobody checks how you write. The badge is your word, so use it only if it is true.
          </p>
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
