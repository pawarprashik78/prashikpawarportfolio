"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Custom inline-SVG illustrated developer avatar (Prashik at his laptop).
 * Designed in an editorial hand-inked line-art style matching the cream, teal & yellow palette.
 * Zero external image dependencies.
 */
export function DeveloperAvatar({ className }: { className?: string }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className={className}>
      <motion.svg
        viewBox="0 0 420 410"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto drop-shadow-[0_14px_24px_rgba(6,106,128,0.28)]"
        role="img"
        aria-label="Illustrated portrait of Prashik working on a laptop with code symbols"
        initial={prefersReducedMotion ? undefined : { y: 8, opacity: 0 }}
        animate={prefersReducedMotion ? undefined : { y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Background animated sketched circle halo */}
        <motion.circle
          cx="210"
          cy="205"
          r="152"
          fill="#066A80"
          stroke="#F7F3E9"
          strokeWidth="3"
          strokeDasharray="10 8"
          strokeLinecap="round"
          opacity="0.72"
          style={{ transformOrigin: "210px 205px" }}
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  rotate: [0, 360],
                  strokeDashoffset: [0, -36],
                }
          }
          transition={
            prefersReducedMotion
              ? undefined
              : {
                  rotate: { duration: 48, repeat: Infinity, ease: "linear" },
                  strokeDashoffset: { duration: 8, repeat: Infinity, ease: "linear" },
                }
          }
        />
        <circle cx="210" cy="205" r="132" fill="#F7F3E9" opacity="0.09" />

        {/* Decorative floating sparkles */}
        <motion.g
          animate={prefersReducedMotion ? undefined : { scale: [1, 1.15, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "82px 118px" }}
        >
          <path
            d="M82 104 L85 115 L96 118 L85 121 L82 132 L79 121 L68 118 L79 115 Z"
            fill="#F4CB62"
            stroke="#172B32"
            strokeWidth="1.5"
          />
        </motion.g>
        <motion.g
          animate={prefersReducedMotion ? undefined : { scale: [1, 1.18, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 4.1, delay: 0.8, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "338px 104px" }}
        >
          <path
            d="M338 92 L340.5 101.5 L350 104 L340.5 106.5 L338 116 L335.5 106.5 L326 104 L335.5 101.5 Z"
            fill="#F7F3E9"
          />
        </motion.g>

        {/* Character gentle float group */}
        <motion.g
          animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Shoulders & hoodie */}
          <path
            d="M108 326 C 110 264, 146 238, 210 238 C 274 238, 310 264, 312 326 Z"
            fill="#172B32"
            stroke="#F7F3E9"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          {/* Hoodie accent stripe / collar */}
          <path
            d="M168 242 C 182 268, 238 268, 252 242"
            stroke="#F4CB62"
            strokeWidth="4"
            strokeLinecap="round"
          />
          {/* Hoodie drawstrings */}
          <path d="M188 262 L185 288" stroke="#F7F3E9" strokeWidth="3" strokeLinecap="round" />
          <path d="M232 262 L235 288" stroke="#F7F3E9" strokeWidth="3" strokeLinecap="round" />

          {/* Neck */}
          <rect
            x="190"
            y="204"
            width="40"
            height="42"
            rx="14"
            fill="#F7F3E9"
            stroke="#172B32"
            strokeWidth="4"
          />
          {/* Neck shadow */}
          <path d="M192 220 C205 230, 215 230, 228 220" stroke="#0789A5" strokeWidth="3" strokeLinecap="round" opacity="0.4" />

          {/* Ears */}
          <ellipse cx="144" cy="158" rx="12" ry="18" fill="#F7F3E9" stroke="#172B32" strokeWidth="4" />
          <ellipse cx="276" cy="158" rx="12" ry="18" fill="#F7F3E9" stroke="#172B32" strokeWidth="4" />
          <path d="M144 152 C148 156, 148 162, 144 166" stroke="#172B32" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M276 152 C272 156, 272 162, 276 166" stroke="#172B32" strokeWidth="2.4" strokeLinecap="round" />

          {/* Head */}
          <path
            d="M148 148 C148 92, 174 68, 210 68 C246 68, 272 92, 272 148 C272 194, 246 222, 210 222 C174 222, 148 194, 148 148 Z"
            fill="#F7F3E9"
            stroke="#172B32"
            strokeWidth="4.5"
          />

          {/* Expressive modern dark hair (hand-inked illustrated feel) */}
          <path
            d="M145 144 C138 96, 162 56, 212 56 C258 56, 286 88, 276 144 C268 118, 250 100, 224 96 C204 93, 182 104, 162 118 C153 125, 149 134, 145 144 Z"
            fill="#172B32"
            stroke="#F7F3E9"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Subtle hair shine stroke */}
          <path
            d="M180 76 C198 68, 222 68, 238 77"
            stroke="#0789A5"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.7"
          />
          {/* Playful cowlick */}
          <path
            d="M214 57 C222 44, 238 42, 242 52"
            stroke="#F7F3E9"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Eyebrows */}
          <path d="M174 134 C180 129, 191 129, 197 134" stroke="#172B32" strokeWidth="3.8" strokeLinecap="round" />
          <path d="M223 134 C229 129, 240 129, 246 134" stroke="#172B32" strokeWidth="3.8" strokeLinecap="round" />

          {/* Clean modern glasses */}
          <rect
            x="167"
            y="142"
            width="36"
            height="25"
            rx="8"
            fill="#0789A5"
            fillOpacity="0.14"
            stroke="#172B32"
            strokeWidth="3.5"
          />
          <rect
            x="217"
            y="142"
            width="36"
            height="25"
            rx="8"
            fill="#0789A5"
            fillOpacity="0.14"
            stroke="#172B32"
            strokeWidth="3.5"
          />
          <path d="M203 153 C207 149, 213 149, 217 153" stroke="#172B32" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M150 150 L167 152" stroke="#172B32" strokeWidth="3" strokeLinecap="round" />
          <path d="M253 152 L270 150" stroke="#172B32" strokeWidth="3" strokeLinecap="round" />

          {/* Eyes */}
          <circle cx="185" cy="154" r="4.5" fill="#172B32" />
          <circle cx="186.5" cy="152.5" r="1.4" fill="#FFFFFF" />
          <circle cx="235" cy="154" r="4.5" fill="#172B32" />
          <circle cx="236.5" cy="152.5" r="1.4" fill="#FFFFFF" />

          {/* Subtle nose */}
          <path d="M210 158 C206 168, 206 175, 214 176" stroke="#172B32" strokeWidth="3" strokeLinecap="round" />

          {/* Friendly warm smile */}
          <path d="M192 190 C202 203, 222 202, 230 189" stroke="#172B32" strokeWidth="3.8" strokeLinecap="round" />

          {/* Cheek accents */}
          <ellipse cx="171" cy="179" rx="7" ry="4" fill="#F4CB62" opacity="0.55" />
          <ellipse cx="249" cy="179" rx="7" ry="4" fill="#F4CB62" opacity="0.55" />

          {/* Stylized laptop in foreground */}
          <path
            d="M118 282 L302 282 L292 362 L128 362 Z"
            fill="#F7F3E9"
            stroke="#172B32"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          {/* Laptop base bar */}
          <path
            d="M96 362 L324 362 C328 362, 330 370, 322 374 L98 374 C90 370, 92 362, 96 362 Z"
            fill="#172B32"
            stroke="#F7F3E9"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Laptop screen emblem with subtle active glow & blinking cursor */}
          <rect
            x="174"
            y="302"
            width="72"
            height="40"
            rx="10"
            fill="#0789A5"
            stroke="#172B32"
            strokeWidth="3"
          />
          <motion.rect
            x="177"
            y="305"
            width="66"
            height="34"
            rx="8"
            fill="#F4CB62"
            animate={prefersReducedMotion ? { opacity: 0.06 } : { opacity: [0.03, 0.14, 0.03] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
          />
          <path
            d="M196 314 L186 322 L196 330 M218 314 L228 322 L218 330 M211 311 L203 333"
            stroke="#F4CB62"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <motion.rect
            x="233"
            y="314"
            width="3.5"
            height="16"
            rx="1.5"
            fill="#F7F3E9"
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: [1, 0, 1] }}
            transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }}
          />

          {/* Stickers on laptop lid */}
          <circle cx="144" cy="304" r="7" fill="#F4CB62" stroke="#172B32" strokeWidth="2.2" />
          <rect x="262" y="330" width="16" height="10" rx="3" fill="#066A80" stroke="#172B32" strokeWidth="2" />
        </motion.g>

        {/* Coffee mug beside laptop with animated steam */}
        <g transform="translate(324, 326)">
          <path
            d="M0 10 L30 10 L27 42 C27 46, 3 46, 3 42 Z"
            fill="#F4CB62"
            stroke="#172B32"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path
            d="M29 17 C39 17, 39 33, 28 33"
            stroke="#172B32"
            strokeWidth="3.2"
            fill="none"
            strokeLinecap="round"
          />
          <motion.path
            d="M9 3 C7 -4, 13 -9, 10 -16 M20 3 C18 -5, 24 -9, 21 -16"
            stroke="#F7F3E9"
            strokeWidth="2.4"
            strokeLinecap="round"
            animate={prefersReducedMotion ? undefined : { y: [0, -4, 0], opacity: [0.45, 0.95, 0.45] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </g>

        {/* Hand-drawn code bracket accents (hidden on narrow mobile to keep badge spacing airy) */}
        <g className="hidden sm:block">
          <path
            d="M64 218 L48 232 L64 246"
            stroke="#F7F3E9"
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M356 218 L372 232 L356 246"
            stroke="#F4CB62"
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </motion.svg>
    </div>
  );
}
