import { site } from "@/config";

// Cada grupo repite los textos para ser más ancho que la pantalla;
// el track tiene 2 grupos idénticos y se mueve -50% => loop sin saltos.
const REPEAT = 6;

function Group({ hidden }: { hidden?: boolean }) {
  const { items } = site.marquee;
  return (
    <ul
      className="flex shrink-0 items-center"
      aria-hidden={hidden || undefined}
    >
      {Array.from({ length: REPEAT }).flatMap((_, r) =>
        items.map((text, i) => (
          <li key={`${r}-${i}`} className="flex items-center whitespace-nowrap">
            <span className="px-10">{text}</span>
            <span aria-hidden className="text-on-accent/80">
              •
            </span>
          </li>
        )),
      )}
    </ul>
  );
}

export function Marquee() {
  const { items, durationSeconds = 30 } = site.marquee;
  if (!items.length) return null;
  return (
    <div className="bg-accent py-1.5 text-on-accent">
      <div className="overflow-hidden border-y-2 border-on-accent">
        <div
          className="marquee-track font-display flex h-7 w-max items-center text-sm font-semibold"
          style={
            {
              "--marquee-duration": `${durationSeconds}s`,
            } as React.CSSProperties
          }
        >
          <Group />
          <Group hidden />
        </div>
      </div>
    </div>
  );
}
