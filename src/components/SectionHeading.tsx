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
        <div
          className={`flex items-center gap-3 ${
            align === "center" ? "justify-center" : "justify-start"
          }`}
        >
          <span className="gold-rule" />
          <span
            className={`text-sm font-semibold tracking-widest uppercase ${
              light ? "text-gold-400" : "text-gold-600"
            }`}
          >
            {eyebrow}
          </span>
          {align === "center" && <span className="gold-rule" />}
        </div>
      )}
      <h2
        className={`mt-3 text-3xl sm:text-4xl font-bold ${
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
