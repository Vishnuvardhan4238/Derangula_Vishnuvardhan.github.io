import { Spark } from '../Icons'

const documents = [
  { name: 'research-notes.md', meta: 'indexed · 248 chunks' },
  { name: 'design-spec.pdf', meta: 'indexed · 96 chunks' },
  { name: 'api-contract.pdf', meta: 'indexed · 54 chunks' },
]

const nodes = [
  [22, 30], [44, 16], [70, 26], [88, 44], [78, 66], [54, 74], [30, 62], [14, 48],
  [58, 40], [40, 44], [66, 52],
]

const edges: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 0],
  [8, 9], [9, 10], [10, 8], [8, 2], [9, 5], [10, 4], [8, 1], [9, 6],
]

export default function RecallVisual() {
  return (
    <div className="relative h-full min-h-[20rem] w-full overflow-hidden bg-[#050810]">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(90%_70%_at_70%_10%,rgba(61,139,255,0.22),transparent_60%),radial-gradient(70%_60%_at_10%_90%,rgba(139,92,246,0.16),transparent_65%)]"
      />
      <div aria-hidden className="grid-lines absolute inset-0 opacity-40" />

      <svg
        aria-hidden
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full opacity-70"
      >
        {edges.map(([a, b], index) => (
          <line
            key={`${a}-${b}`}
            x1={nodes[a][0]}
            y1={nodes[a][1]}
            x2={nodes[b][0]}
            y2={nodes[b][1]}
            stroke={index % 3 === 0 ? '#8b5cf6' : '#3d8bff'}
            strokeWidth="0.18"
            strokeOpacity="0.35"
            strokeDasharray="1.6 2.4"
            style={{ animation: `dash-flow ${9 + index}s linear infinite` }}
          />
        ))}
        {nodes.map(([x, y], index) => (
          <circle
            key={`n-${index}`}
            cx={x}
            cy={y}
            r={index % 4 === 0 ? 0.85 : 0.5}
            fill={index % 3 === 0 ? '#a78bfa' : '#7cc4ff'}
            opacity="0.85"
          />
        ))}
      </svg>

      <div className="relative flex h-full items-center justify-center p-4 sm:p-6">
        <div className="anim-float-slow w-full max-w-[27rem] overflow-hidden rounded-xl border border-white/10 bg-[#080c14]/92 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] backdrop-blur-md">
          <div className="flex items-center gap-2 border-b border-white/[0.07] px-3 py-2">
            <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
            <span className="ml-2 font-mono text-[0.55rem] uppercase tracking-[0.18em] text-mute">
              RecallAI
            </span>
            <span className="ml-auto rounded border border-white/[0.08] px-1.5 py-0.5 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-white/40">
              workspace
            </span>
          </div>

          <div className="grid grid-cols-5 gap-0">
            <div className="col-span-2 border-r border-white/[0.06] p-2.5">
              <p className="font-mono text-[0.46rem] uppercase tracking-[0.18em] text-white/35">
                Library
              </p>
              <div className="mt-2 space-y-1.5">
                {documents.map((doc) => (
                  <div
                    key={doc.name}
                    className="rounded-md border border-white/[0.06] bg-white/[0.03] px-2 py-1.5"
                  >
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2 rounded-[2px] border border-cyan/50 bg-cyan/10" />
                      <span className="truncate text-[0.52rem] text-white/80">{doc.name}</span>
                    </div>
                    <p className="mt-0.5 pl-[1.05rem] font-mono text-[0.42rem] uppercase tracking-[0.08em] text-white/25">
                      {doc.meta}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-2 flex items-center gap-1 rounded-md border border-dashed border-white/[0.1] px-2 py-1.5">
                <span className="text-[0.55rem] leading-none text-white/35">+</span>
                <span className="text-[0.48rem] text-white/30">Upload</span>
              </div>
            </div>

            <div className="col-span-3 p-2.5">
              <div className="flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-white/[0.04] px-2 py-1.5">
                <Spark className="h-2.5 w-2.5 text-cyan" />
                <span className="truncate text-[0.52rem] text-white/70">
                  What are the key risks in these docs?
                </span>
              </div>

              <div className="mt-2 rounded-md border border-white/[0.07] bg-gradient-to-b from-white/[0.045] to-transparent p-2">
                <div className="flex items-center gap-1.5">
                  <span className="grid h-3.5 w-3.5 place-items-center rounded-[4px] bg-gradient-to-br from-cyan/40 to-violet/40 text-[0.4rem] font-semibold text-white">
                    R
                  </span>
                  <span className="font-mono text-[0.44rem] uppercase tracking-[0.14em] text-white/45">
                    Answer · grounded
                  </span>
                </div>
                <div className="mt-2 space-y-1">
                  <div className="skeleton-line h-1 w-full rounded-full" />
                  <div className="skeleton-line h-1 w-[88%] rounded-full" />
                  <div className="skeleton-line h-1 w-[94%] rounded-full" />
                  <div className="skeleton-line h-1 w-[62%] rounded-full" />
                </div>
                <div className="mt-2 flex flex-wrap gap-1">
                  {['research-notes', 'design-spec', 'api-contract'].map((source) => (
                    <span
                      key={source}
                      className="rounded border border-electric/25 bg-electric/10 px-1.5 py-0.5 font-mono text-[0.4rem] uppercase tracking-[0.08em] text-[#a8c8ff]"
                    >
                      {source}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-2 flex items-center justify-between rounded-md border border-white/[0.06] bg-white/[0.02] px-2 py-1">
                <span className="font-mono text-[0.4rem] uppercase tracking-[0.12em] text-white/30">
                  FAISS · cosine
                </span>
                <span className="flex gap-1">
                  <span className="h-1 w-1 rounded-full bg-cyan" />
                  <span className="h-1 w-1 rounded-full bg-electric" />
                  <span className="h-1 w-1 rounded-full bg-violet" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(5,6,10,0.55),transparent_45%)]" />
    </div>
  )
}
