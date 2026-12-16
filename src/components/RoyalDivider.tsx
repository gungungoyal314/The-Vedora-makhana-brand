interface RoyalDividerProps {
  tone?: 'dark' | 'light';
}

export function RoyalDivider({ tone = 'light' }: RoyalDividerProps) {
  const strokeColor = tone === 'dark' ? '#E6C77A' : '#B68D40';
  return (
    <div className="flex items-center justify-center gap-3 my-2" aria-hidden="true">
      <div
        className="h-px w-14 sm:w-24"
        style={{ background: `linear-gradient(to right, transparent, ${strokeColor})` }}
      />
      <svg
        width="26"
        height="16"
        viewBox="0 0 26 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M13 1C14.8 4.8 14.8 9.2 13 13C11.2 9.2 11.2 4.8 13 1Z"
          stroke={strokeColor}
          strokeWidth="1.2"
        />
        <path
          d="M13 13C15.5 10.5 18.5 7.5 21.5 5.5C19.5 9.5 16.5 12 13 13Z"
          stroke={strokeColor}
          strokeWidth="1.1"
        />
        <path
          d="M13 13C10.5 10.5 7.5 7.5 4.5 5.5C6.5 9.5 9.5 12 13 13Z"
          stroke={strokeColor}
          strokeWidth="1.1"
        />
        <circle cx="13" cy="14.5" r="1" fill={strokeColor} />
      </svg>
      <div
        className="h-px w-14 sm:w-24"
        style={{ background: `linear-gradient(to left, transparent, ${strokeColor})` }}
      />
    </div>
  );
}
