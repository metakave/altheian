import React from "react";

const PREFIXES = [
  "সংবাদ বিশ্লেষণ:",
  "Multi-Outlet Coverage Analysis:",
];

/**
 * Renders a news headline with the leading "সংবাদ বিশ্লেষণ:" (or English equivalent)
 * colored in Altheian Blue (#0b82c6) and the rest of the title in crisp black (#000000).
 */
export function renderStyledHeadline(text: string): React.ReactNode {
  if (!text) return null;
  for (const prefix of PREFIXES) {
    if (text.startsWith(prefix)) {
      const rest = text.slice(prefix.length);
      return (
        <>
          <span className="text-[#0b82c6]">{prefix}</span>
          <span className="text-black">{rest}</span>
        </>
      );
    }
  }
  return <span className="text-black">{text}</span>;
}
