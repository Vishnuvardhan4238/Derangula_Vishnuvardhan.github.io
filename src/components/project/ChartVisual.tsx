import { useMemo } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const W = 560
const H = 300
const PAD = { top: 30, right: 16, bottom: 28, left: 44 }

const closes = [
  41, 43, 42, 45, 47, 46, 48, 51, 50, 52, 54, 53, 56, 58, 57, 59, 61, 60, 63, 65, 64, 66, 68, 70,
  69, 72,
]

export default function ChartVisual() {
  const reduce = useReducedMotion()

  const { candles, linePath, areaPath, forecastPath, yTicks } = useMemo(() => {
    const series = closes.map((close, index) => {
      const prev = index === 0 ? close - 1.4 : closes[index - 1]
      const open = prev + Math.sin(index * 2.1) * 0.8
      const spread = 1.1 + Math.abs(Math.sin(index * 1.7)) * 1.8
      return {
        open,
        close,
        high: Math.max(open, close) + spread,
        low: Math.min(open, close) - spread,
      }
    })

    const all = series.flatMap((candle) => [candle.high, candle.low])
    const min = Math.min(...all) - 3
    const max = Math.max(...all) + 3
    const plotW = W - PAD.left - PAD.right
    const plotH = H - PAD.top - PAD.bottom
    const slot = plotW / series.length
    const x = (index: number) => PAD.left + slot * index + slot / 2
    const y = (value: number) => PAD.top + ((max - value) / (max - min)) * plotH

    const candleShapes = series.map((candle, index) => ({
      x: x(index),
      bodyX: PAD.left + slot * index + slot * 0.2,
      bodyW: Math.max(3, slot * 0.6),
      bodyY: y(Math.max(candle.open, candle.close)),
      bodyH: Math.max(2, Math.abs(y(candle.open) - y(candle.close))),
      wickTop: y(candle.high),
      wickBottom: y(candle.low),
      up: candle.close >= candle.open,
    }))

    const points = series.map((candle, index) => [x(index), y(candle.close)] as const)
    const path = points
      .map(([px, py], index) => `${index === 0 ? 'M' : 'L'}${px.toFixed(1)},${py.toFixed(1)}`)
      .join(' ')
    const area = `${path} L${points[points.length - 1][0].toFixed(1)},${H - PAD.bottom} L${
      points[0][0].toFixed(1)
    },${H - PAD.bottom} Z`

    const lastX = points[points.length - 1][0]
    const lastY = points[points.length - 1][1]
    const forecast = `M${lastX},${lastY} L${lastX + slot},${(lastY - 8).toFixed(1)} L${
      lastX + slot * 2
    },${(lastY - 4).toFixed(1)} L${(lastX + slot * 3).toFixed(1)},${(lastY - 18).toFixed(1)}`

    const ticks = Array.from({ length: 4 }, (_, index) => {
      const value = min + ((max - min) / 4) * (index + 1)
      return { value: Math.round(value), y: y(value) }
    })

    return {
      candles: candleShapes,
      linePath: path,
      areaPath: area,
      forecastPath: forecast,
      yTicks: ticks,
    }
  }, [])

  return (
    <div className="relative h-full min-h-[20rem] w-full overflow-hidden bg-[#06070d]">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(90%_70%_at_80%_0%,rgba(139,92,246,0.2),transparent_60%),radial-gradient(70%_60%_at_0%_100%,rgba(61,139,255,0.14),transparent_65%)]"
      />

      <div className="relative flex h-full flex-col p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-mono text-[0.5rem] uppercase tracking-[0.2em] text-mute sm:text-[0.55rem]">
              Pipeline · regression
            </p>
            <p className="mt-1 font-display text-[0.82rem] text-white sm:text-[0.92rem]">
              Price series &amp; model fit
            </p>
          </div>
          <div className="flex flex-wrap gap-1">
            {['Ridge', 'Random Forest', 'XGBoost'].map((model) => (
              <span
                key={model}
                className="rounded-md border border-white/[0.09] bg-white/[0.03] px-2 py-1 font-mono text-[0.46rem] uppercase tracking-[0.1em] text-mist sm:text-[0.5rem]"
              >
                {model}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-3 flex-1">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="h-full w-full"
            role="img"
            aria-label="Illustrative stock price chart with candlesticks, a fitted trend line and a dashed forecast segment"
          >
            <defs>
              <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3d8bff" stopOpacity="0.4" />
                <stop offset="70%" stopColor="#8b5cf6" stopOpacity="0.09" />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#53d6ff" />
                <stop offset="60%" stopColor="#3d8bff" />
                <stop offset="100%" stopColor="#a78bfa" />
              </linearGradient>
            </defs>

            {yTicks.map((tick) => (
              <g key={tick.value}>
                <line
                  x1={PAD.left}
                  y1={tick.y}
                  x2={W - PAD.right}
                  y2={tick.y}
                  stroke="rgba(255,255,255,0.06)"
                  strokeDasharray="3 5"
                />
                <text
                  x={PAD.left - 8}
                  y={tick.y + 3}
                  textAnchor="end"
                  fill="rgba(255,255,255,0.28)"
                  fontSize="8"
                  fontFamily="monospace"
                >
                  {tick.value}
                </text>
              </g>
            ))}

            {candles.map((candle, index) => (
              <g key={index} opacity={0.55}>
                <line
                  x1={candle.x}
                  y1={candle.wickTop}
                  x2={candle.x}
                  y2={candle.wickBottom}
                  stroke={candle.up ? '#53d6ff' : '#8b5cf6'}
                  strokeWidth="1"
                  strokeOpacity="0.55"
                />
                <rect
                  x={candle.bodyX}
                  y={candle.bodyY}
                  width={candle.bodyW}
                  height={candle.bodyH}
                  rx="1"
                  fill={candle.up ? '#3d8bff' : '#8b5cf6'}
                  fillOpacity="0.4"
                />
              </g>
            ))}

            <motion.path
              d={areaPath}
              fill="url(#areaFill)"
              initial={reduce ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.4 }}
            />

            <motion.path
              d={linePath}
              fill="none"
              stroke="url(#lineGrad)"
              strokeWidth="2"
              strokeLinecap="round"
              initial={reduce ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.7, ease: [0.22, 1, 0.36, 1] }}
            />

            <motion.path
              d={forecastPath}
              fill="none"
              stroke="#c4b5fd"
              strokeWidth="1.6"
              strokeDasharray="5 5"
              strokeLinecap="round"
              initial={reduce ? false : { opacity: 0 }}
              whileInView={{ opacity: 0.9 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 1.5 }}
            />

            <circle
              cx={candles[candles.length - 1].x}
              cy={candles[candles.length - 1].bodyY}
              r="3"
              fill="#e9f4ff"
            />
          </svg>
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-2.5">
          <div className="flex items-center gap-3 font-mono text-[0.46rem] uppercase tracking-[0.14em] text-mute">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-[2px] w-4 bg-gradient-to-r from-cyan to-electric" /> fit
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-[2px] w-4 border-t border-dashed border-violet" /> forecast
            </span>
          </div>
          <p className="font-mono text-[0.44rem] uppercase tracking-[0.1em] text-white/25">
            Illustrative visualization — not model output
          </p>
        </div>
      </div>
    </div>
  )
}
