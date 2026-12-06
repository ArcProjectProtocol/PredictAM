
import { motion } from 'motion/react'
import { Users } from 'lucide-react'

import { tickerData } from './tickerData'

const YES_COLOR = '#00A87D'
const NO_COLOR = '#EF4444'

export default function ActivityTicker() {
  const repeatedActivity = [...tickerData, ...tickerData]

  if (tickerData.length === 0) return null

  return (
    <div className="overflow-hidden border-b border-[#E5E2D9] bg-white">
      <div className="mx-auto flex h-[39px] max-w-[1630px] items-center gap-3 px-4 sm:px-7 lg:px-10">
        <div className="flex shrink-0 items-center gap-1.5 border-r border-[#E5E2D9] pr-3">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#00A87D]" />

          
        </div>

        <div className="min-w-0 flex-1 overflow-hidden">
          <motion.div
            className="flex w-max items-center gap-8"
            animate={{ x: ['0%', '-50%'] }}
            transition={{
              duration: 90,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            {repeatedActivity.map((item, index) => (
              <div
                key={`${item.id}-${index}`}
                className="flex shrink-0 items-center gap-2 text-[11px] text-[#78827B]"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#F1F0E9]">
                  <Users size={11} className="text-[#89928B]" />
                </span>

                <span>{item.name}</span>
                <span>{item.action}</span>

                <strong
                  className="font-bold"
                  style={{
                    color:
                      item.side === 'YES' ? YES_COLOR : NO_COLOR,
                  }}
                >
                  {item.side}
                </strong>

                <span className="max-w-[220px] truncate">
                  on {item.question}
                </span>

                <span className="text-[#D6D9D4]">•</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
