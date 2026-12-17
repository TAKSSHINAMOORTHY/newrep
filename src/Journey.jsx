import React, { useRef } from "react";
import { useInView } from "framer-motion";
import { ShoppingBag, Check, Code2 } from "lucide-react";
function Illustration({ name, children, box }) {
  const ref = useRef(null);
  const visible = useInView(ref);
  return (
    <svg
      ref={ref}
      className={name + " " + (visible ? "playing" : "")}
      viewBox={box}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}
export function Wave() {
  return (
    <Illustration name="wave" box="0 0 480 150">
      <defs>
        <linearGradient id="spectrum">
          <stop stopColor="var(--accent)" stopOpacity="0" />
          <stop offset=".26" stopColor="var(--accent)" />
          <stop offset=".72" stopColor="var(--accent2)" />
          <stop offset="1" stopColor="var(--accent2)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {Array.from({ length: 26 }, (_, i) => (
        <path
          key={i}
          style={{ animationDelay: -i * 0.14 + "s" }}
          d={`M0 75 C 96 ${-82 + i * 11} 132 ${228 - i * 10} 231 75 S 373 ${-50 + i * 10} 480 75`}
          stroke="url(#spectrum)"
          strokeWidth="1.3"
          opacity=".67"
          fill="none"
        />
      ))}
    </Illustration>
  );
}
export function Workspace() {
  return (
    <Illustration name="workspace" box="0 0 470 400">
      <defs>
        <linearGradient id="case" x2="1" y2="1">
          <stop stopColor="#4b568d" />
          <stop offset=".48" stopColor="#202643" />
          <stop offset="1" stopColor="#15172d" />
        </linearGradient>
        <linearGradient id="shirt" x2="1" y2="1">
          <stop stopColor="#dcd2ff" />
          <stop offset="1" stopColor="#8363ec" />
        </linearGradient>
      </defs>
      {[140, 168, 194].map((r) => (
        <circle
          key={r}
          cx="235"
          cy="201"
          r={r}
          fill="none"
          stroke="var(--accent)"
          opacity=".18"
          strokeDasharray="3 6"
        />
      ))}
      <g className="editor">
        <rect
          x="25"
          y="56"
          width="350"
          height="249"
          rx="19"
          stroke="#8899ed"
          fill="url(#case)"
        />
        <rect x="35" y="93" width="330" height="201" rx="10" fill="#0e1327" />
        {["#fe959d", "#ffce83", "#68e5c9"].map((c, i) => (
          <circle key={i} cx={48 + i * 15} cy="75" r="4" fill={c} />
        ))}
        <text
          x="135"
          y="80"
          fill="#e3e7ff"
          fontFamily="monospace"
          fontSize="13"
        >
          Storefront.jsx
        </text>
        {[92, 150, 112, 72, 139, 96, 153, 100, 56].map((w, i) => (
          <g key={i} transform={`translate(54 ${115 + i * 19})`}>
            <text y="4" fontSize="11" fill="#7582b1" fontFamily="monospace">
              {i + 1}
            </text>
            <g className="type-line" style={{ animationDelay: i * 0.29 + "s" }}>
              <rect
                x={24 + (i % 3) * 14}
                width={w * 0.34}
                height="6"
                rx="3"
                fill={i % 2 ? "#c6a1ff" : "#6ed9ff"}
              />
              <rect
                x={32 + (i % 3) * 14 + w * 0.34}
                width={w * 0.66}
                height="6"
                rx="3"
                fill={i % 3 ? "#6476b9" : "#72e6ca"}
              />
            </g>
          </g>
        ))}
      </g>
      <g className="phone">
        <rect
          x="272"
          y="105"
          width="158"
          height="248"
          rx="24"
          fill="url(#case)"
          stroke="#b4baff"
          strokeWidth="2"
        />
        <rect x="280" y="113" width="142" height="232" rx="18" fill="#121732" />
        <rect x="328" y="120" width="46" height="5" rx="3" fill="#49557f" />
        <rect x="293" y="142" width="116" height="102" rx="11" fill="#262f56" />
        <path
          d="M335 156 Q351 173 367 156 L396 171 383 194 374 188 374 229 328 229 328 188 319 194 306 171Z"
          fill="url(#shirt)"
        />
        <rect x="295" y="258" width="78" height="6" rx="3" fill="#c5c9f6" />
        <rect x="295" y="272" width="46" height="5" rx="2" fill="#717cac" />
        <rect x="294" y="293" width="114" height="36" rx="10" fill="#7960ef" />
        <ShoppingBag x={341} y={300} size={21} color="white" />
        <g className="success">
          <rect
            x="294"
            y="293"
            width="114"
            height="36"
            rx="10"
            fill="#54eac4"
          />
          <Check x={340} y={299} color="#113644" />
        </g>
      </g>
      <g className="cursor">
        <path
          d="M0 0 L6 29 12 21 20 33 26 29 18 17 29 15Z"
          fill="white"
          stroke="#33376a"
          strokeWidth="2"
        />
      </g>
      <g transform="translate(88 278)">
        <rect width="64" height="64" fill="#28345b" stroke="#72e6ef" rx="16" />
        <Code2 x={13} y={13} size={38} color="#78e7ff" />
      </g>
    </Illustration>
  );
}
