export default function BrandMark({ className = 'h-9 w-9' }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect width="40" height="40" rx="11" fill="#15452C" />
      <path
        d="M26.6 12.4c-1.7-1.6-3.9-2.5-6.4-2.5-4 0-6.9 2.1-6.9 5.3 0 2.6 1.7 4 5.4 4.9l2.3.5c2.9.7 4.1 1.5 4.1 3.2 0 2.1-2 3.4-5.2 3.4-2.8 0-5-1-6.7-2.9"
        fill="none"
        stroke="#F7F5EF"
        strokeWidth="3.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="28.1" cy="27.4" r="2.4" fill="#E9BA66" />
    </svg>
  );
}
