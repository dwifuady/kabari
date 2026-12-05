import React from "react";

export const KabariLogoIcon: React.FC<{ readonly size?: number }> = ({
  size = 88,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    style={{ display: "block", flexShrink: 0 }}
  >
    <rect width="64" height="64" rx="16" fill="#0A7EA4" />
    <rect x="14" y="18" width="36" height="32" rx="8" fill="#FFFFFF" />
    <rect x="21" y="12" width="5" height="10" rx="2.5" fill="#E0F2FE" />
    <rect x="38" y="12" width="5" height="10" rx="2.5" fill="#E0F2FE" />
    <path
      d="M24 35.5L29.5 41L41 29.5"
      stroke="#16A34A"
      strokeWidth="4.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CheckCircleIcon: React.FC<{
  readonly size?: number;
  readonly color?: string;
}> = ({ size = 28, color = "#16A34A" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    style={{ display: "block", flexShrink: 0 }}
  >
    <circle cx="12" cy="12" r="10" fill={color} />
    <path
      d="M8 12.5L10.8 15.2L16.2 9.5"
      stroke="#FFFFFF"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const AlertTriangleIcon: React.FC<{
  readonly size?: number;
  readonly color?: string;
}> = ({ size = 28, color = "#D97706" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    style={{ display: "block", flexShrink: 0 }}
  >
    <path
      d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <line
      x1="12"
      y1="9"
      x2="12"
      y2="13"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <circle cx="12" cy="17" r="1.2" fill={color} />
  </svg>
);

export const WhatsAppBubbleIcon: React.FC<{
  readonly size?: number;
  readonly color?: string;
}> = ({ size = 28, color = "#FFFFFF" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    style={{ display: "block", flexShrink: 0 }}
  >
    <path
      d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
