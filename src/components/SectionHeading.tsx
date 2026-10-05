type Props = {
  eyebrow?: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
  light?: boolean;
  as?: "h1" | "h2";
  className?: string;
};

export function SectionHeading({ eyebrow, title, lead, align = "left", light = false, as: Tag = "h2", className = "" }: Props) {
  const centered = align === "center";
  return (
    <div className={`${centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}>
      {eyebrow && <p className={`eyebrow ${light ? "eyebrow-light" : ""} ${centered ? "justify-center" : ""}`}>{eyebrow}</p>}
      <Tag className={`h-section mt-4 ${light ? "!text-white" : ""}`}>{title}</Tag>
      {lead && <p className={`mt-5 text-lg leading-relaxed ${light ? "text-white/75" : "text-ink-soft"}`}>{lead}</p>}
    </div>
  );
}
