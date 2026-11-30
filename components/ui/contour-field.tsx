const LINES = [
  "M0 42 C140 16 250 72 390 46 S650 14 800 50 S1040 78 1200 38",
  "M0 68 C160 44 260 100 410 72 S660 38 810 76 S1050 104 1200 64",
  "M0 94 C150 70 270 126 420 98 S680 64 830 102 S1070 130 1200 90",
  "M0 120 C170 96 280 152 430 124 S690 90 840 128 S1080 156 1200 116",
  "M0 146 C160 122 270 178 420 150 S680 116 830 154 S1070 182 1200 142",
  "M0 168 C150 148 260 196 410 172 S670 140 820 176 S1060 202 1200 166",
  "M0 24 C140 4 250 54 390 30 S650 0 800 34 S1040 60 1200 22",
];

export function ContourField({
  difficulty,
  animated = false,
  className = "",
}: {
  difficulty: string;
  animated?: boolean;
  className?: string;
}) {
  const count =
    difficulty === "Advanced" ? 7 : difficulty === "Beginner" ? 3 : 5;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 180"
      preserveAspectRatio="none"
      className={`pointer-events-none text-contour opacity-40 ${className}`}
    >
      <g fill="none" stroke="currentColor" strokeWidth="1">
        {LINES.slice(0, count).map((line) => (
          <path key={line} d={line} />
        ))}
      </g>
      <path
        d="M0 110 C220 80 340 150 520 110 S860 70 1200 120"
        fill="none"
        stroke="var(--route)"
        strokeWidth="1.5"
        strokeDasharray="5 7"
        className={animated ? "route-dash" : undefined}
      />
    </svg>
  );
}
