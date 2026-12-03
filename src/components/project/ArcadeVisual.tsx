const INVADER = [
  '00100000100',
  '00010001000',
  '00111111100',
  '01101110110',
  '11111111111',
  '10111111101',
  '10100000101',
  '00011011000',
]

function Invader({
  x,
  y,
  scale = 2.1,
  color = '#a8c8ff',
  opacity = 1,
}: {
  x: number
  y: number
  scale?: number
  color?: string
  opacity?: number
}) {
  return (
    <g transform={`translate(${x} ${y})`} fill={color} opacity={opacity}>
      {INVADER.map((row, rowIndex) =>
        row.split('').map((cell, colIndex) =>
          cell === '1' ? (
            <rect
              key={`${rowIndex}-${colIndex}`}
              x={colIndex * scale}
              y={rowIndex * scale}
              width={scale}
              height={scale}
            />
          ) : null,
        ),
      )}
    </g>
  )
}

export default function ArcadeVisual() {
  return (
    <div className="relative h-full min-h-[20rem] w-full overflow-hidden bg-[#05070f]">
      <div aria-hidden className="absolute inset-0">
        <div
          className="starfield absolute inset-0 opacity-70"
          style={{ animation: 'starfield-pan 34s linear infinite' }}
        />
        <div
          className="starfield absolute inset-0 opacity-40"
          style={{ animation: 'starfield-pan 58s linear infinite', transform: 'scale(1.4)' }}
        />
        <div className="absolute inset-x-0 bottom-[-20%] h-[45%] bg-[radial-gradient(ellipse_at_center,rgba(83,214,255,0.16),transparent_65%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_0%,rgba(139,92,246,0.16),transparent_60%)]" />
      </div>

      <div className="relative flex h-full flex-col justify-between p-4 sm:p-6">
        <div className="flex items-center justify-between font-mono text-[0.5rem] uppercase tracking-[0.2em] text-cyan/70 sm:text-[0.56rem]">
          <span>Score 0000</span>
          <span className="text-white/40">Wave 01</span>
          <span className="flex items-center gap-1">
            <span className="text-white/40">Lives</span>
            <span className="h-1.5 w-1.5 bg-cyan" />
            <span className="h-1.5 w-1.5 bg-cyan" />
            <span className="h-1.5 w-1.5 bg-cyan/30" />
          </span>
        </div>

        <div className="relative flex flex-1 items-center justify-center py-4">
          <svg
            viewBox="0 0 260 150"
            className="w-full max-w-[26rem]"
            role="img"
            aria-label="Illustration of the Space Invaders arcade game: invader formation, player ship and laser"
          >
            <defs>
              <linearGradient id="shipBody" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#dff4ff" />
                <stop offset="55%" stopColor="#53d6ff" />
                <stop offset="100%" stopColor="#3d8bff" />
              </linearGradient>
              <linearGradient id="laserGrad" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#53d6ff" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#eaf6ff" />
              </linearGradient>
            </defs>

            <g opacity="0.9">
              {[0, 1, 2].map((row) =>
                [0, 1, 2, 3, 4, 5, 6].map((col) => (
                  <Invader
                    key={`${row}-${col}`}
                    x={14 + col * 34}
                    y={10 + row * 24}
                    scale={2.1}
                    color={row === 0 ? '#bda8ff' : '#9dc4ff'}
                    opacity={0.85 - row * 0.18}
                  />
                )),
              )}
            </g>

            <g>
              <rect x="128" y="46" width="2.4" height="34" fill="url(#laserGrad)" style={{ animation: 'laser 3.4s ease-in-out infinite' }} />
            </g>

            <g transform="translate(112 106)" fill="url(#shipBody)">
              <rect x="16" y="0" width="4" height="5" />
              <rect x="10" y="5" width="16" height="4" />
              <rect x="6" y="9" width="24" height="4" />
              <rect x="2" y="13" width="32" height="4" />
              <rect x="0" y="17" width="36" height="3" opacity="0.7" />
            </g>

            <g stroke="#53d6ff" strokeOpacity="0.2" strokeDasharray="2 3">
              <line x1="0" y1="133" x2="260" y2="133" />
            </g>
          </svg>
        </div>

        <div className="flex items-center justify-between border-t border-white/[0.07] pt-2.5 font-mono text-[0.48rem] uppercase tracking-[0.18em] text-white/35 sm:text-[0.52rem]">
          <span>← → Move</span>
          <span>Space · Fire</span>
          <span className="hidden sm:inline">Pygame build</span>
        </div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.14] mix-blend-overlay"
        style={{
          backgroundImage:
            'repeating-linear-gradient(to bottom, rgba(255,255,255,0.5) 0 1px, transparent 1px 3px)',
        }}
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_0_100px_rgba(0,0,0,0.9)]" />
    </div>
  )
}
