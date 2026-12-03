import { Reveal } from "./Reveal";

export function SectionHeading({ title, intro }: { title: string; intro?: string }) {
  return (
    <Reveal className="mb-8 max-w-2xl md:mb-12">
      <h2 className="font-display text-4xl font-bold leading-[0.95] sm:text-5xl">{title}</h2>
      {intro && <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-muted sm:text-lg">{intro}</p>}
    </Reveal>
  );
}
