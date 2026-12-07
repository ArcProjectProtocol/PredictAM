
import { motion } from 'motion/react'
import arcLogo from '../../assets/arc.png'

function FinalCTA() {
  return (
    <section className="px-5 pb-20 pt-8 sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55 }}
        className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#020D25] px-6 py-14 text-center sm:px-12 sm:py-16"
      >
        <div className="mx-auto max-w-2xl">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
            PredictAM
          </p>

          <h2 className="text-3xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
            The future is uncertain.
            <span className="mt-2 block text-white/65">
              Your reputation doesn't have to be.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-white/65 sm:text-base">
            Every forecast is an opportunity to share your perspective,
            demonstrate your knowledge, and build a track record that speaks
            for itself.
          </p>

          {/* Arc image space */}
          <div className="mx-auto mt-10 flex flex-col items-center justify-center gap-3">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-white/10 p-3">
              <img
                src={arcLogo}
                alt="Arc logo"
                className="h-full w-full object-contain"
              />
            </div>

            <div className="text-center">
              <p className="text-sm font-semibold text-white">
                Built on Arc
              </p>
              <p className="mt-1 text-xs text-white/45">
                Powered by Arc Network
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default FinalCTA
