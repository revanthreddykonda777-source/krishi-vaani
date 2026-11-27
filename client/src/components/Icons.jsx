// Hand-drawn line icons (no icon library, no emojis).

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

const Svg = ({ size = 24, children, ...rest }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...rest}>
    {children}
  </svg>
);

export const MicIcon = (p) => (
  <Svg {...p}>
    <rect x="9" y="3" width="6" height="11" rx="3" />
    <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7" />
  </Svg>
);

export const StopIcon = (p) => (
  <Svg {...p}>
    <rect x="7" y="7" width="10" height="10" rx="2.5" fill="currentColor" stroke="none" />
  </Svg>
);

export const SpeakerIcon = (p) => (
  <Svg {...p}>
    <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" />
    <path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" />
  </Svg>
);

export const PhoneIcon = (p) => (
  <Svg {...p}>
    <path d="M5 4h3.2l1.6 4-2 1.3a10.5 10.5 0 0 0 5 5l1.3-2 4 1.6V17a2 2 0 0 1-2 2A14.9 14.9 0 0 1 3 6a2 2 0 0 1 2-2z" />
  </Svg>
);

export const HistoryIcon = (p) => (
  <Svg {...p}>
    <path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1" />
    <path d="M3.5 4.5v4h4M12 8v4.5l3 1.8" />
  </Svg>
);

export const BackIcon = (p) => (
  <Svg {...p}>
    <path d="M15 5l-7 7 7 7" />
  </Svg>
);

export const CheckIcon = (p) => (
  <Svg {...p}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </Svg>
);

export const RedoIcon = (p) => (
  <Svg {...p}>
    <path d="M4 12a8 8 0 1 0 2.4-5.7L4 8.5" />
    <path d="M4 4v4.5h4.5" />
  </Svg>
);

export const AlertIcon = (p) => (
  <Svg {...p}>
    <path d="M12 3.5l9.5 16.5h-19z" />
    <path d="M12 10v4.5M12 17.5v.01" />
  </Svg>
);

export const ShieldIcon = (p) => (
  <Svg {...p}>
    <path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.9-7.5-9.5V6z" />
    <path d="M9 12l2 2 4-4" />
  </Svg>
);

export const ClockIcon = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </Svg>
);

export const SprayIcon = (p) => (
  <Svg {...p}>
    <path d="M8 9h7v11a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z" />
    <path d="M10 9V6h3v3M13 6h3l1.5-1.5M18.5 7.5h.01M20 5h.01M20 10h.01M18.5 2.5h.01" />
  </Svg>
);

export const LeafIcon = (p) => (
  <Svg {...p}>
    <path d="M5 19c0-8 5.5-14 15-14 0 9.5-6 15-14 15" />
    <path d="M5 19c3-4 6-6.5 9.5-8.5" />
  </Svg>
);

export const SendIcon = (p) => (
  <Svg {...p}>
    <path d="M4 12l16-8-6 16-2.5-6.5z" />
  </Svg>
);

export const KeyboardIcon = (p) => (
  <Svg {...p}>
    <rect x="2.5" y="6" width="19" height="12" rx="2" />
    <path d="M6 10h.01M9.5 10h.01M13 10h.01M16.5 10h.01M7.5 14h9" />
  </Svg>
);

export const ShopIcon = (p) => (
  <Svg {...p}>
    <path d="M4 9.5L5.5 4h13L20 9.5" />
    <path d="M4 9.5c0 1.4 1.1 2.5 2.7 2.5s2.6-1.1 2.6-2.5c0 1.4 1.1 2.5 2.7 2.5s2.7-1.1 2.7-2.5c0 1.4 1 2.5 2.6 2.5S20 10.9 20 9.5" />
    <path d="M5.5 12v8h13v-8M10 20v-4.5h4V20" />
  </Svg>
);

export const WhatsAppIcon = (p) => (
  <Svg {...p}>
    <path d="M4.5 19.5l1.2-3.6A8 8 0 1 1 8.6 18.6z" />
    <path d="M9 8.8c.3 2.6 2.4 4.9 5.2 5.4l1-1.2-1.7-.9-.8.8c-.9-.4-1.7-1.2-2.1-2.1l.8-.8-.9-1.7z" />
  </Svg>
);

export const CameraIcon = (p) => (
  <Svg {...p}>
    <path d="M4 8h3l1.5-2.5h7L17 8h3v11H4z" />
    <circle cx="12" cy="13" r="3.5" />
  </Svg>
);

export const CloudIcon = (p) => (
  <Svg {...p}>
    <path d="M7 18h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7 9.5 4.25 4.25 0 0 0 7 18z" />
    <path d="M9 21l1-2M13 21l1-2" />
  </Svg>
);

export const SproutLogo = ({ size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
    <rect width="64" height="64" rx="18" fill="var(--leaf)" />
    <path d="M32 50V30" stroke="var(--paper)" strokeWidth="4" strokeLinecap="round" />
    <path d="M32 34c0-9 6-15 15-15 0 9-6 15-15 15z" fill="var(--turmeric)" />
    <path d="M32 38c0-7-5-12-12-12 0 7 5 12 12 12z" fill="var(--paper)" />
    <path d="M20 50h24" stroke="var(--paper)" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

// ---------------------------------------------------------------- crops
export const CropIcon = ({ crop, size = 28 }) => {
  switch (crop) {
    case 'chilli':
      return (
        <Svg size={size}>
          <path d="M15.5 5.5c-1.5 0-2.3 1-2.5 2.2-.5 3.6-3 7.6-8 10.3 5.8 1.7 11.6-1.4 12.8-7.7.4-2.4-.4-4.8-2.3-4.8z" />
          <path d="M15.5 5.5c.3-1.4 1.3-2.3 2.8-2.5" />
        </Svg>
      );
    case 'cotton':
      return (
        <Svg size={size}>
          <circle cx="9" cy="10" r="3.2" />
          <circle cx="15" cy="10" r="3.2" />
          <circle cx="12" cy="14.5" r="3.2" />
          <path d="M8 17.5l-2 3M16 17.5l2 3M12 17.7V21" />
        </Svg>
      );
    case 'paddy':
      return (
        <Svg size={size}>
          <path d="M12 21V10c0-3 1.2-5.5 3.5-7" />
          <path d="M12 14c-2.5-.3-4.2-1.8-4.8-4.2 2.5.2 4.2 1.5 4.8 4.2zM12 10.5c2.2-.6 3.6-2 4-4.2-2.3.4-3.6 1.8-4 4.2zM12 17.5c2.4-.4 4-1.8 4.6-4.1-2.4.3-4 1.6-4.6 4.1z" />
        </Svg>
      );
    case 'tomato':
      return (
        <Svg size={size}>
          <path d="M12 7.5c-4.6 0-8 3-8 6.8S7.4 21 12 21s8-2.9 8-6.7-3.4-6.8-8-6.8z" />
          <path d="M12 7.5L9.5 5M12 7.5l2.5-2.5M12 7.5V3.5M12 7.5l-3.5 1M12 7.5l3.5 1" />
        </Svg>
      );
    case 'maize':
      return (
        <Svg size={size}>
          <path d="M12 3c2.2 0 3.5 2.6 3.5 7.5S14.2 19 12 19s-3.5-3.6-3.5-8.5S9.8 3 12 3z" />
          <path d="M10 7h4M9.5 10.5h5M10 14h4" />
          <path d="M12 19v2.5M8.5 12.5C6 14 5 17 5.5 20.5c2.5-.5 4.5-2.2 5.5-4.5M15.5 12.5C18 14 19 17 18.5 20.5c-2.5-.5-4.5-2.2-5.5-4.5" />
        </Svg>
      );
    case 'groundnut':
      return (
        <Svg size={size}>
          <path d="M9.5 3.5c2.4 0 4 1.8 4 4 0 1.3-.7 2-.7 3s.7 1.7.7 3c0 2.3-1.6 4-4 4s-4-1.7-4-4c0-1.3.7-2 .7-3s-.7-1.7-.7-3c0-2.2 1.6-4 4-4z" />
          <path d="M8 7.5h3M8 14h3M13.5 17.5c1 1.6 2.6 2.6 5 3" />
        </Svg>
      );
    case 'redgram':
      return (
        <Svg size={size}>
          <path d="M12 21V4" />
          <path d="M12 8c-3 0-5 1.5-6 4 3 .3 5-1 6-4zM12 12c3 0 5 1.5 6 4-3 .3-5-1-6-4z" />
          <circle cx="7" cy="17" r="1.3" />
          <circle cx="9.5" cy="18.5" r="1.3" />
          <circle cx="17" cy="9" r="1.3" />
        </Svg>
      );
    case 'brinjal':
      return (
        <Svg size={size}>
          <path d="M14.5 7.5c3 1.5 4.5 4.5 3.8 8-.8 3.6-4.2 5.6-7.6 4.8-3.6-.8-5.4-4.4-4.2-7.6.9-2.3 2.8-3.5 4.6-4.3 1.2-.5 2.3-1.3 3.4-.9z" />
          <path d="M14.5 7.5c-.6-1.8-.2-3.4 1-4.5M12.2 8.3c.8-1.6 2.6-2 4.3-1.3 1.6.6 2.4 2 2.3 3.5" />
        </Svg>
      );
    case 'onion':
      return (
        <Svg size={size}>
          <path d="M12 8c-4 2.5-6.5 5.3-6.5 8.2 0 3 2.9 4.8 6.5 4.8s6.5-1.8 6.5-4.8C18.5 13.3 16 10.5 12 8z" />
          <path d="M12 8V3M12 8c-1 2.6-1.4 6.5-.6 13M12 8c1 2.6 1.4 6.5.6 13M9.5 21l-.5 1M14.5 21l.5 1" />
        </Svg>
      );
    case 'bengalgram':
    case 'blackgram':
    case 'greengram':
      return (
        <Svg size={size}>
          <path d="M5 17c1.5-6 6.5-11 14-12-.8 7.5-6 12.5-12 14" />
          <circle cx="10" cy="14" r="1.6" />
          <circle cx="13" cy="11" r="1.6" />
          <circle cx="16" cy="8" r="1.4" />
          <path d="M5 17l-1.5 3" />
        </Svg>
      );
    case 'sesame':
      return (
        <Svg size={size}>
          <path d="M12 21V3" />
          <path d="M12 7c-2.2-.2-3.5 1-3.8 3.2 2.2.2 3.5-1 3.8-3.2zM12 11c2.2-.2 3.5 1 3.8 3.2-2.2.2-3.5-1-3.8-3.2zM12 15c-2.2-.2-3.5 1-3.8 3.2 2.2.2 3.5-1 3.8-3.2z" />
        </Svg>
      );
    case 'sunflower':
      return (
        <Svg size={size}>
          <circle cx="12" cy="9" r="3" />
          <path d="M12 3v1.5M12 13.5V15M6 9h1.5M16.5 9H18M7.8 4.8l1 1M15.2 12.2l1 1M7.8 13.2l1-1M15.2 5.8l1-1" />
          <path d="M12 15v6M12 18c-2 0-3.5-1-4-2.5 2 0 3.5.8 4 2.5z" />
        </Svg>
      );
    case 'jowar':
      return (
        <Svg size={size}>
          <path d="M12 21v-9" />
          <circle cx="12" cy="5" r="1.4" />
          <circle cx="10" cy="7.5" r="1.4" />
          <circle cx="14" cy="7.5" r="1.4" />
          <circle cx="12" cy="10" r="1.4" />
          <path d="M12 16c-3 0-5-1.5-6-4 3 0 5 1.5 6 4zM12 18c2.5-.3 4.3-1.8 5-4-2.5.2-4.3 1.6-5 4z" />
        </Svg>
      );
    case 'sugarcane':
      return (
        <Svg size={size}>
          <path d="M9 21V7M15 21V9" />
          <path d="M7.5 11h3M7.5 15.5h3M13.5 13h3M13.5 17.5h3" />
          <path d="M9 7c-1.5-2-3.5-3-6-3 1 2.2 3 3.4 6 3zM9 7c1-2.3 2.7-3.6 5-4-.6 2.4-2.3 3.7-5 4zM15 9c1.5-2 3.5-3 6-3-1 2.2-3 3.4-6 3z" />
        </Svg>
      );
    default:
      return <LeafIcon size={size} />;
  }
};
