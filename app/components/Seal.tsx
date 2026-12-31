"use client";

import WidgetPreview from "./WidgetPreview";
import { useTheme } from "./theme";
import { PRESETS } from "@/lib/badge";
import type { Style } from "@/lib/badge";

/** A sample badge that follows the page's own theme. */
export default function Seal({ style = "stamp", size }: { style?: Style; size?: number }) {
  return <WidgetPreview style={style} theme={useTheme()} message={PRESETS[0]} size={size} />;
}
