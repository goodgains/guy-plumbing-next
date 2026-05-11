type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "start" | "center";
  tone?: "dark" | "light";
};

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "start",
  tone = "dark",
}: SectionHeadingProps) {
  return (
    <div
      className={
        align === "center"
          ? "mx-auto max-w-5xl text-center"
          : "max-w-5xl"
      }
    >
      {eyebrow ? (
        <p className={`text-lg font-black tracking-normal ${tone === "light" ? "text-sky-300" : "text-red-600"}`}>
          {eyebrow}
        </p>
      ) : null}
      <h2 className={`mt-4 text-5xl font-black leading-[1.04] md:text-6xl ${tone === "light" ? "cool-heading" : "text-blue-950"}`}>
        {title}
      </h2>
      {text ? (
        <p className={`mt-7 max-w-4xl text-2xl leading-10 ${tone === "light" ? "text-blue-100" : "text-slate-600"}`}>
          {text}
        </p>
      ) : null}
    </div>
  );
}
