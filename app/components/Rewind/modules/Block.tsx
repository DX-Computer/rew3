import { blockShapes, GLYPH_DEPTH } from "../../../lib/glyphs";

export default function Block({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const { width, outers, holes, depths } = blockShapes(text);
  const face = [...outers, ...holes].map((points) => `M${points}Z`).join(" ");

  return (
    <svg
      role="img"
      aria-label={text}
      viewBox={`-0.04 -0.04 ${width + GLYPH_DEPTH + 0.1} ${1 + GLYPH_DEPTH + 0.08}`}
      className={`flex relative w-auto shrink-0 ${className ?? ""}`}
    >
      {depths.map((points, index) => (
        <path
          key={`d${index}`}
          d={points}
          fillRule="evenodd"
          className="fill-hot"
        />
      ))}
      <path
        d={face}
        fillRule="evenodd"
        className="fill-bright stroke-line"
        strokeWidth={0.05}
        strokeLinejoin="round"
      />
    </svg>
  );
}
