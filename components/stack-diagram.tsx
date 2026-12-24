// Each plane uses the same isometric projection so the registration lines align.
export function StackDiagram() {
  return (
    <svg
      aria-hidden="true"
      className="diagram"
      viewBox="0 0 480 420"
      fill="none"
    >
      <defs>
        <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="8" cy="8" r="1" fill="currentColor" opacity=".32" />
        </pattern>
        <pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse">
          <path
            d="M28 0H0V28"
            stroke="currentColor"
            strokeWidth=".8"
            opacity=".42"
          />
        </pattern>
        <radialGradient id="fade">
          <stop offset=".5" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="edge">
          <rect width="480" height="420" fill="url(#fade)" />
        </mask>
      </defs>
      <rect width="480" height="420" fill="url(#dots)" mask="url(#edge)" />
      <g
        stroke="currentColor"
        strokeWidth=".8"
        strokeDasharray="4 5"
        opacity=".65"
      >
        <path d="M240 12V408M72 94V320M408 94V320M18 238l444-222M18 16l444 222M18 404l444-222M18 182l444 222" />
      </g>
      {["#112e52", "#6085ab", "#e4effa"].map((fill, i) => (
        <g
          key={fill}
          className="stack-layer"
          style={{ animationDelay: (i + 1) * 140 + "ms" }}
          transform={`translate(240 ${292 - i * 82})`}
        >
          <path
            d="M-168 0v12l168 84 168-84V0"
            fill={i === 2 ? "#aac2db" : "#0c2443"}
            stroke="currentColor"
          />
          <path d="M0 84v12l168-84V0" fill="#112e52" opacity=".5" />
          <g transform="matrix(1 .5 -1 .5 0 -84)">
            <rect width="168" height="168" fill={fill} stroke="currentColor" />
            <rect
              width="168"
              height="168"
              fill="url(#grid)"
              color={i === 2 ? "#183b66" : "#fff"}
            />
            <rect
              x="14"
              y="14"
              width="140"
              height="140"
              stroke={i === 2 ? "#183b66" : "white"}
              opacity=".55"
              strokeDasharray="4 4"
            />
            {i === 2 && <path d="M56 56h56v56H56z" fill="#183b66" />}
          </g>
          {[-168, 0, 168].map((x) => (
            <circle
              key={x}
              cx={x}
              cy={x === 0 ? 84 : 0}
              r="4"
              fill="var(--bg)"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          ))}
        </g>
      ))}
      <path d="M240 212v164" stroke="currentColor" strokeDasharray="4 5" />
      {[48, 432].map((x) =>
        [48, 370].map((y) => (
          <path
            key={x + "-" + y}
            d={`M${x - 5} ${y}h10m-5 -5v10`}
            stroke="currentColor"
          />
        )),
      )}
    </svg>
  );
}
