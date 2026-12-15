type Props = {
  eyebrow?: string;
  title: string;
  lead?: string;
  /** "left" is centred on phones and left-aligned from sm up; "center" is centred everywhere. */
  align?: "left" | "center";
  light?: boolean;
  as?: "h1" | "h2";
  className?: string;
};

export function SectionHeading({ eyebrow, title, lead, align = "left", light = false, as: Tag = "h2", className = "" }: Props) {
  const centered = align === "center";
  return (
    <div data-reveal className={`mx-auto max-w-2xl text-center ${centered ? "" : "sm:mx-0 sm:text-left"} ${className}`}>
      {eyebrow && (
        <p className={`eyebrow eyebrow-center justify-center ${light ? "eyebrow-light" : ""} ${centered ? "" : "eyebrow-center-mobile sm:justify-start"}`}>{eyebrow}</p>
      )}
      <Tag className={`h-section whitespace-pre-line ${eyebrow ? "mt-4" : ""} ${light ? "!text-white" : ""}`}>{title}</Tag>
      {lead && <p className={`mt-5 whitespace-pre-line text-lg leading-relaxed ${light ? "text-white/75" : "text-ink-soft"}`}>{lead}</p>}
    </div>
  );
}
