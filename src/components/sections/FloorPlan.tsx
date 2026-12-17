const tables = [
  { x: 36, y: 76, filled: false },
  { x: 106, y: 76, filled: true },
  { x: 176, y: 76, filled: false },
  { x: 246, y: 76, filled: false },
  { x: 36, y: 148, filled: false },
  { x: 106, y: 148, filled: false },
  { x: 176, y: 148, filled: true },
  { x: 246, y: 148, filled: false },
];

export function FloorPlan() {
  return (
    <svg
      viewBox="0 0 320 240"
      aria-hidden="true"
      className="h-auto w-full"
      fill="none"
    >
      <path
        d="M130 239 H1 V1 H319 V239 H190"
        stroke="var(--plan-line, var(--line))"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
      />

      <rect
        x="28"
        y="28"
        width="264"
        height="18"
        stroke="var(--plan-line, var(--line))"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M28 37 H292"
        stroke="var(--plan-line, var(--line))"
        strokeWidth="1"
        strokeDasharray="2 5"
        vectorEffect="non-scaling-stroke"
      />

      {tables.map((table, index) => (
        <g key={index}>
          <rect
            x={table.x}
            y={table.y}
            width="44"
            height="28"
            rx="2"
            fill={table.filled ? "var(--plan-accent, var(--accent))" : "none"}
            stroke={
              table.filled
                ? "var(--plan-accent, var(--accent))"
                : "var(--plan-line, var(--line))"
            }
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
          <circle
            cx={table.x + 22}
            cy={table.y + 14}
            r="4"
            stroke={
              table.filled
                ? "var(--deep)"
                : "var(--plan-line, var(--line))"
            }
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
          />
          <circle
            cx={table.x - 7}
            cy={table.y + 14}
            r="3.5"
            stroke="var(--plan-line, var(--line))"
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
          />
          <circle
            cx={table.x + 51}
            cy={table.y + 14}
            r="3.5"
            stroke="var(--plan-line, var(--line))"
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
          />
        </g>
      ))}

      <path
        d="M160 232 V206 H198 V180"
        stroke="var(--plan-accent, var(--accent))"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        vectorEffect="non-scaling-stroke"
      />
      <circle
        cx="160"
        cy="232"
        r="3"
        fill="var(--plan-accent, var(--accent))"
      />
    </svg>
  );
}
