import type { SkillLogoId } from "@/types";
import { cn } from "@/lib/utils";

interface TechLogoProps {
  id: SkillLogoId;
  color: string;
  className?: string;
}

/**
 * Recognizable vector brand marks rendered directly on the cream surface.
 * Zero enclosing boxes, zero arbitrary letter abbreviations.
 */
export function TechLogo({ id, color, className }: TechLogoProps) {
  const cls = cn("shrink-0", className);

  switch (id) {
    case "react":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill={color} />
          <ellipse cx="12" cy="12" rx="10" ry="3.8" stroke={color} strokeWidth="1.7" />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="3.8"
            stroke={color}
            strokeWidth="1.7"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="3.8"
            stroke={color}
            strokeWidth="1.7"
            transform="rotate(120 12 12)"
          />
        </svg>
      );

    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <circle cx="12" cy="12" r="10" stroke={color} strokeWidth="1.8" />
          <path d="M8.5 16V8.5L17.4 19.6" stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 8.5V13.8" stroke={color} strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );

    case "typescript":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path
            d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"
            stroke={color}
            strokeWidth="1.8"
          />
          <path d="M6.8 11.2h5.4M9.5 11.2v6.6" stroke={color} strokeWidth="1.9" strokeLinecap="round" />
          <path
            d="M17.8 12.1c-.5-.7-1.3-1-2.2-1-1.3 0-2.1.7-2.1 1.7 0 1 .7 1.4 2.1 1.8 1.5.4 2.3.8 2.3 1.9 0 1.2-1 2-2.6 2-1.1 0-2.1-.5-2.6-1.3"
            stroke={color}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case "javascript":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path d="M4 4h16v16H4V4Z" stroke={color} strokeWidth="1.8" strokeLinejoin="round" />
          <path
            d="M11 11.2v4.8c0 1.3-.7 2-1.9 2-.7 0-1.3-.3-1.7-.9"
            stroke={color}
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M17.8 12c-.4-.6-1-.9-1.8-.9-1 0-1.7.5-1.7 1.3 0 .8.6 1.2 1.7 1.5 1.2.3 1.9.7 1.9 1.7 0 1-.8 1.7-2.1 1.7-1 0-1.8-.4-2.2-1.1"
            stroke={color}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case "html5":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path
            d="M4 3h16l-1.5 16L12 21l-6.5-2L4 3Z"
            stroke={color}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M16.2 7.5H7.9l.4 4.2h7.4l-.4 4.1-3.3 1-3.3-1-.2-2"
            stroke={color}
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "css3":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path
            d="M4 3h16l-1.5 16L12 21l-6.5-2L4 3Z"
            stroke={color}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M7.6 7.5h8.8l-.6 4.1H9.5m6.3 0-.5 4.2-3.3 1-3.3-1-.2-1.9"
            stroke={color}
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path
            d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.5 6 12 6Z"
            fill={color}
          />
          <path
            d="M7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.5 12 7 12Z"
            fill={color}
            opacity="0.82"
          />
        </svg>
      );

    case "java":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          {/* Steam curls */}
          <path d="M9.5 3.5c1.5 1.6-1.4 2.7.2 4.3" stroke="#0789A5" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M13.5 2.5c1.6 1.8-1.4 3.2.2 5" stroke="#0789A5" strokeWidth="1.6" strokeLinecap="round" />
          {/* Cup */}
          <path
            d="M6.5 11h9v4.5a4.5 4.5 0 0 1-9 0V11Z"
            stroke={color}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M15.5 12h1.6a2.1 2.1 0 0 1 0 4.2h-1.6" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
          {/* Saucer */}
          <path d="M5 20c3.6 1.1 8.6 1.1 12.2 0" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case "springboot":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          {/* Hexagon outline */}
          <path
            d="M12 2.5 20.5 7.2v9.6L12 21.5 3.5 16.8V7.2L12 2.5Z"
            stroke={color}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Power symbol */}
          <path d="M12 7v5" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <path d="M8.6 9.3a4.6 4.6 0 1 0 6.8 0" stroke={color} strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );

    case "restapi":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <circle cx="5" cy="12" r="2.2" stroke={color} strokeWidth="1.8" />
          <circle cx="19" cy="6.5" r="2.2" stroke={color} strokeWidth="1.8" />
          <circle cx="19" cy="17.5" r="2.2" stroke={color} strokeWidth="1.8" />
          <path d="M7 11.2 16.9 7.3M7 12.8l9.9 3.9" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
          <circle cx="12" cy="12" r="1.4" fill={color} />
        </svg>
      );

    case "hibernate":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path d="M7 3h7l3 5-5 4L7 3Z" stroke={color} strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M17 21h-7l-3-5 5-4 5 9Z" stroke={color} strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M7 3 4 8l3 8 5-4" stroke={color} strokeWidth="1.6" strokeLinejoin="round" opacity="0.7" />
          <path d="M17 21l3-5-3-8-5 4" stroke={color} strokeWidth="1.6" strokeLinejoin="round" opacity="0.7" />
        </svg>
      );

    case "jdbc":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <ellipse cx="12" cy="6" rx="6.5" ry="2.6" stroke={color} strokeWidth="1.8" />
          <path d="M5.5 6v6c0 1.4 2.9 2.6 6.5 2.6s6.5-1.2 6.5-2.6V6" stroke={color} strokeWidth="1.8" />
          <path d="M5.5 12v6c0 1.4 2.9 2.6 6.5 2.6s6.5-1.2 6.5-2.6v-6" stroke={color} strokeWidth="1.8" />
          <path d="M12 10.5v7" stroke="#F4CB62" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case "kafka":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <circle cx="8" cy="12" r="3.2" stroke={color} strokeWidth="1.9" />
          <circle cx="8" cy="4.2" r="2.1" stroke={color} strokeWidth="1.7" />
          <circle cx="8" cy="19.8" r="2.1" stroke={color} strokeWidth="1.7" />
          <circle cx="17.5" cy="7.5" r="2.1" stroke={color} strokeWidth="1.7" />
          <circle cx="17.5" cy="16.5" r="2.1" stroke={color} strokeWidth="1.7" />
          <path
            d="M8 6.3v2.5M8 15.2v2.5M10.9 10.6l4.6-2.1M10.9 13.4l4.6 2.1"
            stroke={color}
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );

    case "redis":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path d="M12 3.5 21 8l-9 4.5L3 8l9-4.5Z" stroke={color} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="m3 12 9 4.5 9-4.5" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="m3 16 9 4.5 9-4.5" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="12" cy="8" r="1.4" fill={color} />
        </svg>
      );

    case "mysql":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path
            d="M4 18c2.2-5 6.4-11 12.2-11.5 1.8-.2 3.4.5 3.8 1.9-1.6-.2-2.9.6-3.7 2-.8 1.4-1.2 3.1-3.1 4.2-1.8 1.1-4.3 1-5.8-.3"
            stroke={color}
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="15.2" cy="9.2" r="0.9" fill={color} />
          <path d="M12.5 5.4c1.3-.9 2.9-.9 4.2-.2" stroke="#D97736" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M4 19.5c3.5 1.4 12.5 1.4 16 0" stroke="#D97736" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case "postgresql":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path
            d="M12 4.5c3.8 0 7 2 7 6.2 0 3.2-1.4 5.2-3.5 5.8-.5 1.9-1.2 4-2.8 4-1.2 0-1.6-1.2-1.7-2.6-.9.1-1.9.1-2.8-.2-2.2-.8-3.7-3.4-3.7-6.6 0-4.3 3.4-6.6 7.5-6.6Z"
            stroke={color}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M15.2 10.2c1.2-.8 2.4-.5 2.8.4" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="10.2" cy="10.2" r="1" fill={color} />
          <path d="M12 14.2v3.6" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case "mongodb":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path
            d="M12 2.8c3.6 3.8 5.2 7.3 5.2 10.7 0 3.3-2.1 5.6-5.2 7.2-3.1-1.6-5.2-3.9-5.2-7.2 0-3.4 1.6-6.9 5.2-10.7Z"
            stroke={color}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M12 5.5v16.2" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case "docker":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          {/* Containers */}
          <rect x="4" y="9" width="3" height="2.8" stroke={color} strokeWidth="1.5" />
          <rect x="7.8" y="9" width="3" height="2.8" stroke={color} strokeWidth="1.5" />
          <rect x="11.6" y="9" width="3" height="2.8" stroke={color} strokeWidth="1.5" />
          <rect x="7.8" y="5.5" width="3" height="2.8" stroke={color} strokeWidth="1.5" />
          <rect x="11.6" y="5.5" width="3" height="2.8" stroke={color} strokeWidth="1.5" />
          {/* Whale hull */}
          <path
            d="M2.8 13.4h15.2c1.2-.1 2.2-.8 2.8-1.9.8.6 1 1.6.4 2.5-.6 1-1.7 1.5-2.6 1.6-1 3.1-3.9 4.9-8 4.9-4.7 0-7.8-2.6-7.8-7.1Z"
            stroke={color}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <circle cx="7.5" cy="16.4" r="0.8" fill={color} />
        </svg>
      );

    case "git":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path
            d="M12 2.8 21.2 12 12 21.2 2.8 12 12 2.8Z"
            stroke={color}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="8.2" r="1.4" fill={color} />
          <circle cx="12" cy="15.8" r="1.4" fill={color} />
          <circle cx="15.8" cy="12" r="1.4" fill={color} />
          <path d="M9.6 5.8 12 8.2v7.6M12 8.2l3.8 3.8" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case "github":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path
            d="M15 21v-3.5a3.8 3.8 0 0 0-1-2.8c2.8-.3 5.7-1.4 5.7-6a4.7 4.7 0 0 0-1.2-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.7 11.7 0 0 0-6 0C6.6 2 5.6 2.3 5.6 2.3a4.3 4.3 0 0 0-.1 3.2A4.7 4.7 0 0 0 4.3 8.7c0 4.6 2.9 5.7 5.7 6a3.8 3.8 0 0 0-1 2.8V21"
            stroke={color}
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M9 17.8c-4 .9-4.6-1.8-6-2" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case "githubactions":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <circle cx="8" cy="8.5" r="4.8" stroke={color} strokeWidth="1.8" />
          <path d="m7 6.8 3 1.7-3 1.7V6.8Z" fill={color} />
          <path d="M12.8 8.5h3.2a2 2 0 0 1 2 2v2.2" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
          <circle cx="18" cy="15.5" r="2.5" stroke={color} strokeWidth="1.7" />
          <path d="M8 13.3v3.2a2 2 0 0 0 2 2h3" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case "aws":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path
            d="M5.5 14c2.8 2.8 9.2 3.3 13 1"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path d="M16.5 13.7 19 14.8l-1.1 2.5" stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <path
            d="M7 11.2V7.8c0-1.1.8-1.8 1.9-1.8s1.9.7 1.9 1.8v3.4M7 9.4h3.8"
            stroke="#172B32"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M13 6.2 14.2 11l1.4-4 1.4 4 1.2-4.8"
            stroke="#172B32"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "postman":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <circle cx="12" cy="12" r="9.2" stroke={color} strokeWidth="1.8" />
          <path d="M15.8 7.8 9.6 14l2.4 2.4 5.2-6.8-1.4-1.8Z" stroke={color} strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M8.5 15.5 6.8 17.2" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case "python":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path
            d="M11.9 3.5c-3.3 0-3.1 1.5-3.1 1.5v2.3h3.2v.8H6.5s-2.5-.3-2.5 3.6c0 3.9 2.2 3.7 2.2 3.7h1.3v-2s-.1-2.2 2.2-2.2h3.7s2.1 0 2.1-2V5.6s.3-2.1-3.6-2.1Z"
            stroke={color}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M12.1 20.5c3.3 0 3.1-1.5 3.1-1.5v-2.3H12v-.8h5.5s2.5.3 2.5-3.6c0-3.9-2.2-3.7-2.2-3.7h-1.3v2s.1 2.2-2.2 2.2h-3.7s-2.1 0-2.1 2v3.6s-.3 2.1 3.6 2.1Z"
            stroke="#C99A00"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="10.2" cy="5.7" r="0.8" fill={color} />
          <circle cx="13.8" cy="18.3" r="0.8" fill="#C99A00" />
        </svg>
      );

    case "pytorch":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path
            d="M16.8 8.3A6.8 6.8 0 1 1 7.2 8.3L12 3.5"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="15.1" cy="5.8" r="1.3" fill={color} />
        </svg>
      );

    case "tensorflow":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path
            d="M12 3 4 7.5v3.4l4-2.3v10.6l4 2.3V14l3 1.7v-3.5L12 10.5V7l8 4.5V7.5L12 3Z"
            stroke={color}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "efficientnet":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          {/* Compound neural scaling blocks */}
          <rect x="3.5" y="10" width="3" height="9" rx="0.8" stroke={color} strokeWidth="1.6" />
          <rect x="8.5" y="7" width="3.5" height="12" rx="0.8" stroke={color} strokeWidth="1.6" />
          <rect x="14" y="4.5" width="4" height="14.5" rx="0.8" stroke={color} strokeWidth="1.6" />
          <path d="M6.5 14.5h2M12 13h2M18 11.5h2.5" stroke="#F4CB62" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case "qgis":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <circle cx="11.5" cy="11.5" r="7.2" stroke={color} strokeWidth="2.4" />
          <path d="M12 12l7.8 7.8" stroke="#D9A400" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M11.2 11.2h4v4" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "gismapping":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path
            d="M3.5 6.8 9 4.5l6 2.5 5.5-2.3v12.5L15 19.5l-6-2.5-5.5 2.3V6.8Z"
            stroke={color}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M9 4.5V17M15 7v12.5" stroke={color} strokeWidth="1.5" opacity="0.7" />
          <circle cx="12" cy="11" r="1.8" fill="#F4CB62" stroke="#172B32" strokeWidth="1.3" />
        </svg>
      );
  }
}
