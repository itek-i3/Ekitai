export default function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  light?: boolean;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      {eyebrow && (
        <span
          className={`inline-block text-sm font-semibold tracking-widest uppercase ${
            light ? "text-gold-400" : "text-gold-600"
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`mt-2 text-3xl sm:text-4xl font-bold ${
          light ? "text-white" : "text-navy-900"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 max-w-3xl text-lg leading-relaxed ${
            align === "center" ? "mx-auto" : ""
          } ${light ? "text-slate-200" : "text-slate-600"}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
