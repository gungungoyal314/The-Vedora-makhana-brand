export function RoyalProcessionBackdrop() {
  return (
    <div
      className="pointer-events-none select-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle Top Corner Rajasthani Chhatri / Arch Filigree */}
      <svg
        className="absolute -top-6 -left-6 w-64 h-64 text-[#E6C77A] opacity-[0.10]"
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0 140 C40 140 50 95 95 95 C95 50 140 40 140 0"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M0 175 C55 175 75 115 115 115 C115 75 175 55 175 0"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeDasharray="3 4"
        />
        <circle cx="48" cy="48" r="24" stroke="currentColor" strokeWidth="1" />
        <circle cx="48" cy="48" r="10" stroke="currentColor" strokeWidth="0.9" />
      </svg>

      {/* Lower Royal Procession Frieze: Caparisoned Elephants & Marwari Horses */}
      <svg
        className="absolute bottom-0 left-0 right-0 w-full h-36 sm:h-44 text-[#E6C77A] opacity-[0.14]"
        viewBox="0 0 1440 200"
        preserveAspectRatio="xMidYMax slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Horizon Palace Line */}
        <line x1="0" y1="186" x2="1440" y2="186" stroke="currentColor" strokeWidth="1" />
        <line x1="0" y1="191" x2="1440" y2="191" stroke="currentColor" strokeWidth="0.6" strokeDasharray="4 6" />

        {/* Left Royal Caparisoned Elephant (Gaja) */}
        <g transform="translate(46, 56)">
          {/* Body & Head */}
          <path
            d="M28 96 C28 54 58 34 102 34 C134 34 156 50 162 76 C168 84 178 96 176 112 C175 122 167 125 162 119 C159 115 162 103 154 96 C152 108 152 120 152 130 L136 130 L134 102 C116 106 96 106 78 102 L76 130 L58 130 L58 98 L44 130 L28 130 Z"
            fill="currentColor"
            fillOpacity="0.32"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          {/* Ear & Tusk */}
          <path
            d="M126 48 C114 48 108 62 114 78 C122 86 134 80 136 66"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M158 88 C170 92 182 88 188 78"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* Royal Howdah Saddle Blanket */}
          <path
            d="M62 38 C76 34 106 34 120 38 L124 78 C104 86 78 86 58 78 Z"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          {/* Ornamental Howdah Canopy */}
          <path
            d="M74 35 L78 14 C86 8 98 8 106 14 L110 35"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path d="M92 4 L92 10" stroke="currentColor" strokeWidth="1.2" />
          {/* Crown Ornament */}
          <circle cx="144" cy="44" r="3.5" stroke="currentColor" strokeWidth="1.1" />
        </g>

        {/* Left-Center Prancing Marwari Horse (Ashva) */}
        <g transform="translate(268, 66)">
          <path
            d="M24 88 C32 68 54 62 84 62 C98 52 108 32 114 18 C118 10 128 8 134 14 L144 26 C146 30 142 35 136 34 L126 30 C122 44 120 56 122 68 C132 76 142 90 144 104 L132 108 C126 96 118 86 110 82 L106 120 L94 120 L96 86 C78 88 64 88 52 84 L44 120 L32 120 L38 86 C28 96 20 108 16 116 L8 110 C12 98 18 92 24 88 Z"
            fill="currentColor"
            fillOpacity="0.28"
            stroke="currentColor"
            strokeWidth="1.35"
          />
          {/* Flowing Tail & Plume */}
          <path
            d="M24 72 C10 74 4 92 8 108"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <path
            d="M118 10 C120 2 128 0 132 6"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          {/* Saddle Cloth */}
          <path
            d="M64 62 L92 62 L94 82 C82 86 72 86 62 82 Z"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1.1"
          />
        </g>

        {/* Center Heritage Palace Arch Silhouette */}
        <g transform="translate(590, 44)">
          <path
            d="M0 142 V76 C0 48 28 32 64 10 C100 32 128 48 128 76 V142"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeOpacity="0.6"
          />
          <path
            d="M128 142 V76 C128 48 156 32 192 10 C228 32 256 48 256 76 V142"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeOpacity="0.6"
          />
          <circle cx="64" cy="64" r="14" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.55" />
          <circle cx="192" cy="64" r="14" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.55" />
        </g>

        {/* Right-Center Prancing Marwari Horse (Mirrored) */}
        <g transform="translate(1154, 66) scale(-1, 1)">
          <path
            d="M24 88 C32 68 54 62 84 62 C98 52 108 32 114 18 C118 10 128 8 134 14 L144 26 C146 30 142 35 136 34 L126 30 C122 44 120 56 122 68 C132 76 142 90 144 104 L132 108 C126 96 118 86 110 82 L106 120 L94 120 L96 86 C78 88 64 88 52 84 L44 120 L32 120 L38 86 C28 96 20 108 16 116 L8 110 C12 98 18 92 24 88 Z"
            fill="currentColor"
            fillOpacity="0.28"
            stroke="currentColor"
            strokeWidth="1.35"
          />
          <path
            d="M24 72 C10 74 4 92 8 108"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <path
            d="M118 10 C120 2 128 0 132 6"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M64 62 L92 62 L94 82 C82 86 72 86 62 82 Z"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1.1"
          />
        </g>

        {/* Right Royal Caparisoned Elephant (Mirrored) */}
        <g transform="translate(1394, 56) scale(-1, 1)">
          <path
            d="M28 96 C28 54 58 34 102 34 C134 34 156 50 162 76 C168 84 178 96 176 112 C175 122 167 125 162 119 C159 115 162 103 154 96 C152 108 152 120 152 130 L136 130 L134 102 C116 106 96 106 78 102 L76 130 L58 130 L58 98 L44 130 L28 130 Z"
            fill="currentColor"
            fillOpacity="0.32"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M126 48 C114 48 108 62 114 78 C122 86 134 80 136 66"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M158 88 C170 92 182 88 188 78"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M62 38 C76 34 106 34 120 38 L124 78 C104 86 78 86 58 78 Z"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M74 35 L78 14 C86 8 98 8 106 14 L110 35"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path d="M92 4 L92 10" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="144" cy="44" r="3.5" stroke="currentColor" strokeWidth="1.1" />
        </g>
      </svg>
    </div>
  );
}
