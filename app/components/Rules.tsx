import { ALLOWED, NOT_ALLOWED } from "@/lib/rules";
import { IconCheck, IconX } from "./icons";

/** The two lists side by side: what you may use AI for, and what you may not. */
export default function Rules({ first = Infinity, as: Heading = "h2" }: { first?: number; as?: "h2" | "h3" }) {
  const lists = [
    { title: "Allowed", says: "You still qualify", Icon: IconCheck, items: ALLOWED },
    { title: "Not allowed", says: "The badge is not for this", Icon: IconX, items: NOT_ALLOWED },
  ];
  return (
    <div className="sw-grid-2 nac-rules">
      {lists.map(({ title, says, Icon, items }) => (
        <section key={title}>
          <div className="sw-head sw-head-sm">
            <Heading className="sw-head-title">{title}</Heading>
            <span className="sw-head-says">{says}</span>
          </div>
          <ul className="sw-rows">
            {items.slice(0, first).map(([name, line]) => (
              <li key={name}>
                <div className="sw-row nac-row-top">
                  <Icon className="sw-icon-md" />
                  <div className="sw-row-text">
                    <strong className="sw-row-name">{name}</strong>
                    <span className="sw-row-line">{line}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
