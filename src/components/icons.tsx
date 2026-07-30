export type IconName =
  | "meadow"
  | "trees"
  | "fire"
  | "cabin"
  | "stars"
  | "path"
  | "pin"
  | "phone"
  | "whatsapp"
  | "telegram"
  | "mail"
  | "menu"
  | "close"
  | "leaf"
  | "chevron"
  | "route";

export function Icon({ name, className }: { name: IconName; className?: string }) {
  const props = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
  };

  switch (name) {
    case "meadow":
      return (
        <svg {...props}>
          <path d="M2 18c2-2 4-2 6 0s4 2 6 0 4-2 6 0" />
          <path d="M2 21c2-2 4-2 6 0s4 2 6 0 4-2 6 0" />
          <path d="M12 3v9" />
          <path d="M9 7l3-4 3 4" />
        </svg>
      );
    case "trees":
      return (
        <svg {...props}>
          <path d="M7 3 3 10h2l-3 5h5v6" />
          <path d="M17 6l-4 8h2.5l-3 6h9l-3-6H21l-4-8Z" />
        </svg>
      );
    case "fire":
      return (
        <svg {...props}>
          <path d="M12 22c4 0 6-2.5 6-6 0-3-2-4-2-7 0 0-1 1-1 3-1-3-3-4-3-8-3 2-5 6-5 10 0 4.5 2 8 5 8Z" />
        </svg>
      );
    case "cabin":
      return (
        <svg {...props}>
          <path d="M3 11 12 4l9 7" />
          <path d="M5 10v10h14V10" />
          <path d="M10 20v-6h4v6" />
        </svg>
      );
    case "stars":
      return (
        <svg {...props}>
          <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
          <circle cx="12" cy="12" r="2.5" />
        </svg>
      );
    case "path":
      return (
        <svg {...props}>
          <path d="M4 20c4-6 4-10 8-10s2 6 8 6" strokeDasharray="2 3" />
          <circle cx="4" cy="20" r="1.4" fill="currentColor" />
          <circle cx="20" cy="16" r="1.4" fill="currentColor" />
        </svg>
      );
    case "pin":
      return (
        <svg {...props}>
          <path d="M12 21s7-6.5 7-11.5A7 7 0 0 0 5 9.5C5 14.5 12 21 12 21Z" />
          <circle cx="12" cy="9.5" r="2.5" />
        </svg>
      );
    case "phone":
      return (
        <svg {...props}>
          <path d="M4 5c0 8.5 6.5 15 15 15l2-4-5-2-2 2c-2-1-4-3-5-5l2-2-2-5-4 1Z" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg {...props}>
          <path d="M7 17l-4 1 1-4a8 8 0 1 1 3 3Z" />
          <path d="M9 9c0 3 2 6 6 6" />
        </svg>
      );
    case "telegram":
      return (
        <svg {...props}>
          <path d="m3 11 17-7-6 17-4-6-6-2Z" />
          <path d="m9 14 8-8" />
        </svg>
      );
    case "mail":
      return (
        <svg {...props}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m4 7 8 6 8-6" />
        </svg>
      );
    case "menu":
      return (
        <svg {...props}>
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      );
    case "close":
      return (
        <svg {...props}>
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      );
    case "leaf":
      return (
        <svg {...props}>
          <path d="M4 20c8 0 16-6 16-16-10 0-16 8-16 16Z" />
          <path d="M6 18c4-4 8-8 12-12" />
        </svg>
      );
    case "chevron":
      return (
        <svg {...props}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      );
    case "route":
      return (
        <svg {...props}>
          <circle cx="6" cy="19" r="2" />
          <circle cx="18" cy="5" r="2" />
          <path d="M8 19h6a4 4 0 0 0 0-8H10a4 4 0 0 1 0-8h6" strokeDasharray="1 3" />
        </svg>
      );
  }
}
