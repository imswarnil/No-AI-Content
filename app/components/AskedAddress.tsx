"use client";

import { usePathname } from "next/navigation";

/** The address that led nowhere, as it was typed, so a slip in it can be seen. */
export default function AskedAddress() {
  return (
    <p className="sw-lost-asked">
      You asked for <code>{usePathname()}</code>
    </p>
  );
}
