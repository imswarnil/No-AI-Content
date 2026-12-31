export type Style =
  | "stamp"
  | "wax"
  | "passport"
  | "postmark"
  | "ribbon"
  | "certificate"
  | "typewriter"
  | "banner"
  | "compact";

export const PRESETS = [
  "Written by a human. AI is used only to refine ideas — never to generate.",
  "100% human-written. No AI-generated text.",
  "The words are mine. AI helps me edit, not write.",
  "Human-first writing. AI assists — the human decides.",
];

export const STYLES: { key: Style; name: string; blurb: string }[] = [
  { key: "stamp", name: "Notary stamp", blurb: "The full seal, for a sidebar" },
  { key: "wax", name: "Wax seal", blurb: "Pressed in, solid colour" },
  { key: "passport", name: "Passport visa", blurb: "Admitted to the open web" },
  { key: "postmark", name: "Postmark", blurb: "Delivered by hand" },
  { key: "ribbon", name: "Prize ribbon", blurb: "100% human, like an award" },
  { key: "certificate", name: "Certificate", blurb: "A declaration with a number" },
  { key: "typewriter", name: "Typewriter byline", blurb: "One quiet line" },
  { key: "banner", name: "Banner", blurb: "For a footer or an about page" },
  { key: "compact", name: "Compact pill", blurb: "Small, for a byline" },
];

export function escapeAttr(s: string) {
  return s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

/** The address people's sites load the badge from. Never the address the page
    happens to be open on: a snippet copied on localhost would be dead code. */
export const PUBLIC_ORIGIN = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://nac.imswarnil.com"
).replace(/\/+$/, "");

/** The shortest embed that works: every setting has a default in widget.js. */
export const ONE_LINE = `<script src="${PUBLIC_ORIGIN}/widget.js" async></script>`;

export const PLATFORMS: { name: string; body: string }[] = [
  { name: "WordPress", body: "Appearance, then Widgets. Add a Custom HTML block and paste." },
  { name: "Ghost", body: "Settings, then Code injection. Or an HTML card inside a post." },
  { name: "Webflow and Framer", body: "Add an Embed or Code element and paste." },
  { name: "Your own HTML", body: "Anywhere in the template: a sidebar, a footer, a byline." },
];
