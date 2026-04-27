type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  tone = "light",
}: SectionHeaderProps) {
  const isDark = tone === "dark";

  return (
    <div
      className={
        align === "center"
          ? "mx-auto max-w-3xl text-center"
          : "max-w-3xl text-left"
      }
    >
      {eyebrow ? (
        <p
          className={`mb-3 text-xs font-black uppercase tracking-[0.18em] ${
            isDark ? "text-[#ffb86a]" : "text-[#f97316]"
          }`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`text-3xl font-black tracking-tight sm:text-4xl ${
          isDark ? "text-white" : "text-[#2a1710]"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-4 text-base leading-7 sm:text-lg ${
            isDark ? "text-[#ffe9c7]" : "text-[#735243]"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
