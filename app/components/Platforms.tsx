import { PLATFORMS } from "@/lib/badge";

/** Where the snippet goes, by what the site is made with. */
export default function Platforms() {
  return (
    <ul className="sw-rows">
      {PLATFORMS.map((p) => (
        <li key={p.name}>
          <div className="sw-row">
            <div className="sw-row-text">
              <strong className="sw-row-name">{p.name}</strong>
              <span className="sw-row-line">{p.body}</span>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
