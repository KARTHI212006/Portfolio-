interface Props {
  index: string;
  label: string;
  title: string;
  id?: string;
}

/** Numbered section header. Title lines split on "\n" for the line-reveal animation. */
export default function SectionHead({ index, label, title, id }: Props) {
  return (
    <header className="mb-12 grid gap-6 border-t border-edge pt-6 md:mb-16 md:grid-cols-12">
      <p className="tag md:col-span-3" data-reveal>
        <span className="text-signal">{index}</span>
        <span className="mx-2 text-faint">/</span>
        {label}
      </p>
      <h2
        id={id}
        data-split
        className="text-[clamp(2.25rem,6vw,5rem)] font-medium leading-[0.95] tracking-tightest md:col-span-9"
      >
        {title.split("\n").map((line) => (
          <span className="line" key={line}>
            <span className="line-inner">{line}</span>
          </span>
        ))}
      </h2>
    </header>
  );
}
