import type { Project } from "@/types";
import { cn } from "@/lib/utils";

interface ProjectPreviewProps {
  variant: Project["previewVariant"];
  className?: string;
}

/**
 * Self-contained bespoke vector previews for each featured project.
 * Zero external image URLs — fast, crisp at any DPR, and styled as editorial concept previews.
 */
export function ProjectPreview({ variant, className }: ProjectPreviewProps) {
  if (variant === "gis-tree") {
    return (
      <div
        className={cn(
          "relative aspect-[16/10] w-full overflow-hidden rounded-2xl border-2 border-ink bg-teal-deep text-cream",
          className
        )}
      >
        {/* Topographic GIS vector contours */}
        <svg
          viewBox="0 0 640 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          role="img"
          aria-label="Conceptual preview of GIS tree intelligence map and EfficientNet-B0 pipeline"
        >
          <rect width="640" height="400" fill="#065A6D" />
          {/* Coordinate grid */}
          <path
            d="M0 80 H640 M0 160 H640 M0 240 H640 M0 320 H640 M128 0 V400 M256 0 V400 M384 0 V400 M512 0 V400"
            stroke="#F7F3E9"
            strokeOpacity="0.08"
            strokeWidth="1"
          />
          {/* Topographic contour loops */}
          <path
            d="M40 290 C120 210, 210 260, 290 175 C370 90, 480 140, 600 85"
            stroke="#F7F3E9"
            strokeOpacity="0.22"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
          <path
            d="M20 340 C130 270, 230 310, 320 220 C410 130, 500 185, 620 145"
            stroke="#F4CB62"
            strokeOpacity="0.38"
            strokeWidth="2"
          />
          <ellipse cx="215" cy="195" rx="110" ry="74" stroke="#F7F3E9" strokeOpacity="0.16" strokeWidth="1.5" />
          <ellipse cx="215" cy="195" rx="68" ry="44" fill="#0789A5" fillOpacity="0.45" stroke="#F7F3E9" strokeOpacity="0.3" strokeWidth="1.5" />

          {/* GIS Tree Markers */}
          {[
            { cx: 185, cy: 175, r: 16, fill: "#F4CB62" },
            { cx: 242, cy: 205, r: 12, fill: "#F7F3E9" },
            { cx: 160, cy: 220, r: 10, fill: "#74C69D" },
            { cx: 300, cy: 150, r: 11, fill: "#74C69D" },
            { cx: 120, cy: 160, r: 9, fill: "#F4CB62" },
          ].map((pin, idx) => (
            <g key={idx}>
              <circle cx={pin.cx} cy={pin.cy} r={pin.r + 8} fill={pin.fill} fillOpacity="0.18" />
              <circle cx={pin.cx} cy={pin.cy} r={pin.r} fill={pin.fill} stroke="#172B32" strokeWidth="2.4" />
              <path
                d={`M${pin.cx} ${pin.cy - pin.r * 0.4} V${pin.cy + pin.r * 0.4}`}
                stroke="#172B32"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>
          ))}

          {/* Floating Pipeline Panel */}
          <rect x="372" y="42" width="228" height="196" rx="16" fill="#F7F3E9" stroke="#172B32" strokeWidth="3" />
          <text x="394" y="74" fill="#172B32" fontSize="12" fontWeight="700" fontFamily="sans-serif" letterSpacing="1.2">
            EFFICIENTNET-B0
          </text>
          <text x="394" y="114" fill="#0789A5" fontSize="38" fontWeight="800" fontFamily="sans-serif">
            90.94%
          </text>
          <text x="394" y="136" fill="#66777A" fontSize="12" fontWeight="600" fontFamily="sans-serif">
            Species Identification Accuracy
          </text>
          <line x1="394" y1="154" x2="578" y2="154" stroke="#172B32" strokeOpacity="0.14" strokeWidth="1.5" />
          {/* Layer tags */}
          <rect x="394" y="170" width="84" height="26" rx="8" fill="#172B32" />
          <text x="410" y="187" fill="#F7F3E9" fontSize="11" fontWeight="600" fontFamily="sans-serif">PyTorch</text>
          <rect x="488" y="170" width="76" height="26" rx="8" fill="#F4CB62" stroke="#172B32" strokeWidth="1.5" />
          <text x="510" y="187" fill="#172B32" fontSize="11" fontWeight="700" fontFamily="sans-serif">QGIS</text>
          <text x="394" y="218" fill="#172B32" fontSize="11" fontWeight="600" fontFamily="sans-serif">
            Tree Age · Climate Impact Layers
          </text>

          {/* Bottom pipeline flow bar */}
          <rect x="40" y="306" width="560" height="58" rx="14" fill="#172B32" fillOpacity="0.92" stroke="#F7F3E9" strokeWidth="2" />
          <g fill="#F7F3E9" fontSize="12" fontWeight="700" fontFamily="sans-serif">
            <text x="72" y="340">Image Input</text>
            <text x="178" y="340" fill="#F4CB62">→</text>
            <text x="210" y="340">Species Model</text>
            <text x="326" y="340" fill="#F4CB62">→</text>
            <text x="358" y="340">Age Estimate</text>
            <text x="466" y="340" fill="#F4CB62">→</text>
            <text x="496" y="340">QGIS Map</text>
          </g>
        </svg>
        <span className="absolute top-3 left-3 rounded-full border border-cream/40 bg-ink/80 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-cream">
          Architecture Preview
        </span>
      </div>
    );
  }

  if (variant === "fairshare") {
    return (
      <div
        className={cn(
          "relative aspect-[16/10] w-full overflow-hidden rounded-2xl border-2 border-ink bg-cream-dark",
          className
        )}
      >
        <svg
          viewBox="0 0 640 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          role="img"
          aria-label="Conceptual UI preview for FairShare++ expense-sharing application"
        >
          <rect width="640" height="400" fill="#EEE7D6" />
          {/* Browser window chrome */}
          <rect x="34" y="32" width="572" height="336" rx="18" fill="#FFFFFF" stroke="#172B32" strokeWidth="3" />
          <path d="M34 74 H606" stroke="#172B32" strokeWidth="2.5" />
          <circle cx="62" cy="53" r="6" fill="#E07A5F" />
          <circle cx="84" cy="53" r="6" fill="#F4CB62" />
          <circle cx="106" cy="53" r="6" fill="#0789A5" />
          <rect x="138" y="42" width="220" height="22" rx="6" fill="#F7F3E9" stroke="#172B32" strokeWidth="1.5" />
          <text x="154" y="57" fill="#66777A" fontSize="11" fontWeight="600" fontFamily="monospace">
            fairshare++ / settlements
          </text>

          {/* Left summary cards */}
          <rect x="58" y="96" width="226" height="92" rx="14" fill="#0789A5" stroke="#172B32" strokeWidth="2.5" />
          <text x="78" y="124" fill="#F7F3E9" fontSize="11" fontWeight="700" fontFamily="sans-serif" opacity="0.88">
            GROUP EXPENSE LEDGER
          </text>
          <text x="78" y="158" fill="#F4CB62" fontSize="22" fontWeight="800" fontFamily="sans-serif">
            Balanced Splits
          </text>
          <text x="78" y="177" fill="#F7F3E9" fontSize="11" fontFamily="sans-serif" opacity="0.9">
            Transparent settlement records
          </text>

          {/* API Architecture Pill Box */}
          <rect x="58" y="206" width="226" height="136" rx="14" fill="#F7F3E9" stroke="#172B32" strokeWidth="2.5" />
          <text x="78" y="232" fill="#172B32" fontSize="11" fontWeight="800" fontFamily="sans-serif" letterSpacing="1">
            FULL-STACK FLOW
          </text>
          {[
            { label: "Next.js UI", badge: "Client", bg: "#172B32", fg: "#F7F3E9", y: 248 },
            { label: "Spring Boot API", badge: "REST", bg: "#0789A5", fg: "#FFFFFF", y: 280 },
            { label: "MySQL Tables", badge: "SQL", bg: "#F4CB62", fg: "#172B32", y: 312 },
          ].map((row) => (
            <g key={row.label}>
              <rect x="76" y={row.y - 10} width="190" height="26" rx="7" fill="#FFFFFF" stroke="#172B32" strokeWidth="1.5" />
              <text x="86" y={row.y + 7} fill="#172B32" fontSize="11" fontWeight="700" fontFamily="sans-serif">
                {row.label}
              </text>
              <rect x="210" y={row.y - 5} width="48" height="16" rx="4" fill={row.bg} />
              <text x="234" y={row.y + 6.5} fill={row.fg} fontSize="9.5" fontWeight="700" fontFamily="sans-serif" textAnchor="middle">
                {row.badge}
              </text>
            </g>
          ))}

          {/* Right settlement rows (conceptual placeholder items, clearly labeled) */}
          <rect x="306" y="96" width="276" height="246" rx="14" fill="#F7F3E9" stroke="#172B32" strokeWidth="2.5" />
          <text x="328" y="124" fill="#172B32" fontSize="12" fontWeight="800" fontFamily="sans-serif">
            Settlement View (Mockup)
          </text>
          {[
            { title: "Shared Trip Costs", sub: "Split evenly · Tracked", status: "Settled", y: 146, color: "#0789A5" },
            { title: "Apartment Utilities", sub: "Multi-member record", status: "Pending", y: 204, color: "#F4CB62" },
            { title: "Group Dinner Bill", sub: "Transparent balance", status: "Settled", y: 262, color: "#0789A5" },
          ].map((item) => (
            <g key={item.title}>
              <rect x="326" y={item.y} width="236" height="46" rx="10" fill="#FFFFFF" stroke="#172B32" strokeWidth="1.8" />
              <text x="342" y={item.y + 20} fill="#172B32" fontSize="12" fontWeight="700" fontFamily="sans-serif">
                {item.title}
              </text>
              <text x="342" y={item.y + 36} fill="#66777A" fontSize="10.5" fontFamily="sans-serif">
                {item.sub}
              </text>
              <rect x="492" y={item.y + 13} width="58" height="20" rx="10" fill={item.color} stroke="#172B32" strokeWidth="1.2" />
              <text
                x="521"
                y={item.y + 26.5}
                fill={item.color === "#F4CB62" ? "#172B32" : "#FFFFFF"}
                fontSize="10"
                fontWeight="700"
                fontFamily="sans-serif"
                textAnchor="middle"
              >
                {item.status}
              </text>
            </g>
          ))}
        </svg>
        <span className="absolute top-3 left-3 rounded-full border border-ink/20 bg-yellow px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-ink">
          Concept Preview
        </span>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative aspect-[16/10] w-full overflow-hidden rounded-2xl border-2 border-ink bg-ink text-cream",
        className
      )}
    >
      <svg
        viewBox="0 0 640 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        role="img"
        aria-label="Conceptual preview of EV Charging Station Finder web application"
      >
        <rect width="640" height="400" fill="#172B32" />
        {/* Stylized road grid */}
        <path
          d="M0 110 L640 150 M0 250 L640 215 M150 0 L195 400 M390 0 L345 400 M520 0 L560 400"
          stroke="#F7F3E9"
          strokeOpacity="0.14"
          strokeWidth="12"
        />
        <path
          d="M0 110 L640 150 M0 250 L640 215 M150 0 L195 400 M390 0 L345 400 M520 0 L560 400"
          stroke="#0789A5"
          strokeOpacity="0.32"
          strokeWidth="2"
          strokeDasharray="10 10"
        />

        {/* Charging Station Pins */}
        {[
          { x: 174, y: 120, color: "#F4CB62" },
          { x: 365, y: 230, color: "#0789A5" },
          { x: 538, y: 142, color: "#F4CB62" },
          { x: 468, y: 298, color: "#74C69D" },
        ].map((pin, idx) => (
          <g key={idx} transform={`translate(${pin.x}, ${pin.y})`}>
            <circle cx="0" cy="0" r="24" fill={pin.color} fillOpacity="0.2" />
            <circle cx="0" cy="0" r="14" fill={pin.color} stroke="#F7F3E9" strokeWidth="2.4" />
            <path d="M2 -7 L-4 1 H1 L-2 7 L5 -1 H0 Z" fill="#172B32" />
          </g>
        ))}

        {/* Floating search card */}
        <rect x="38" y="38" width="248" height="222" rx="16" fill="#F7F3E9" stroke="#172B32" strokeWidth="3" />
        <rect x="56" y="58" width="212" height="34" rx="9" fill="#FFFFFF" stroke="#172B32" strokeWidth="2" />
        <circle cx="74" cy="75" r="5" stroke="#0789A5" strokeWidth="2" />
        <line x1="78" y1="79" x2="82" y2="83" stroke="#0789A5" strokeWidth="2" strokeLinecap="round" />
        <text x="90" y="79" fill="#66777A" fontSize="11" fontWeight="600" fontFamily="sans-serif">
          Search charging stations...
        </text>

        <text x="58" y="116" fill="#172B32" fontSize="11" fontWeight="800" fontFamily="sans-serif" letterSpacing="1">
          DISCOVERY FLOW
        </text>
        {[
          { t: "Station Lookup UI", s: "HTML · CSS · JavaScript", y: 128 },
          { t: "Java Web Backend", s: "Query & request routing", y: 172 },
          { t: "MySQL Database", s: "Structured station records", y: 216 },
        ].map((item) => (
          <g key={item.t}>
            <rect x="56" y={item.y} width="212" height="34" rx="8" fill="#FFFFFF" stroke="#172B32" strokeWidth="1.5" />
            <rect x="64" y={item.y + 8} width="6" height="18" rx="3" fill="#0789A5" />
            <text x="78" y={item.y + 15} fill="#172B32" fontSize="11" fontWeight="700" fontFamily="sans-serif">
              {item.t}
            </text>
            <text x="78" y={item.y + 28} fill="#66777A" fontSize="9.5" fontFamily="sans-serif">
              {item.s}
            </text>
          </g>
        ))}

        {/* Bottom badge */}
        <rect x="38" y="318" width="248" height="44" rx="12" fill="#0789A5" stroke="#F7F3E9" strokeWidth="2" />
        <text x="162" y="345" fill="#F7F3E9" fontSize="12" fontWeight="700" fontFamily="sans-serif" textAnchor="middle">
          EV Charging Station Finder
        </text>
      </svg>
      <span className="absolute top-3 left-3 rounded-full border border-cream/30 bg-cream/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-cream backdrop-blur-sm">
        Concept Preview
      </span>
    </div>
  );
}
