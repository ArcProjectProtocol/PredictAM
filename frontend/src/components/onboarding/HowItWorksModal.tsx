import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChartNoAxesCombined,
  CircleHelp,
  Fingerprint,
  Sparkles,
  CheckCircle2,
} from 'lucide-react'

const STORAGE_KEY = 'predictam-onboarding-completed'

const steps = [
  {
    number: '01',
    eyebrow: 'CREATE A QUESTION',
    title: 'Start with a question.',
    description:
      'Turn an important uncertainty into a clear, verifiable question about a future event.',
    detail: 'Set the question and resolution criteria.',
    icon: CircleHelp,
    highlights: [
      'Create questions about future events',
      'Make the outcome clear and verifiable',
      'Give the community something meaningful to forecast',
    ],
  },
  {
    number: '02',
    eyebrow: 'MAKE A FORECAST',
    title: 'Put your insight to the test.',
    description:
      'Share your perspective, choose an outcome, and explain the reasoning behind your forecast.',
    detail: 'Choose an outcome and provide evidence.',
    icon: ChartNoAxesCombined,
    highlights: [
      'Explore questions from the community',
      'Choose YES or NO',
      'Support your forecast with your reasoning',
    ],
  },
  {
    number: '03',
    eyebrow: 'BUILD YOUR REPUTATION',
    title: 'Let your track record speak.',
    description:
      'As forecasts are resolved, your track record becomes a reflection of your accuracy and reliability.',
    detail: 'Build a record of demonstrated insight.',
    icon: Fingerprint,
    highlights: [
      'Build a history of your forecasts',
      'Develop credibility through accuracy',
      'Show the value of your insights over time',
    ],
  },
]

type HowItWorksModalProps = {
  onComplete?: () => void
}

function HowItWorksModal({ onComplete }: HowItWorksModalProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)

  useEffect(() => {
    try {
      setIsOpen(
        window.localStorage.getItem(STORAGE_KEY) !== 'true',
      )
    } catch {
      setIsOpen(true)
    }
  }, [])

  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen])

  const finishOnboarding = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, 'true')
    } catch {
      // Allow the user to continue even if storage is unavailable.
    }

    setIsOpen(false)
    onComplete?.()
  }

  const handleNext = () => {
    if (currentStep === steps.length - 1) {
      finishOnboarding()
      return
    }

    setCurrentStep((step) => step + 1)
  }

  const handleBack = () => {
    setCurrentStep((step) => Math.max(0, step - 1))
  }

  const step = steps[currentStep]
  const StepIcon = step.icon
  const isLastStep = currentStep === steps.length - 1

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center overflow-y-auto bg-[#101713]/65 px-4 py-6 backdrop-blur-sm sm:px-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="onboarding-title"
            className="relative my-auto w-full max-w-[520px] overflow-hidden rounded-[28px] border border-[#E8E8E1] bg-white shadow-[0_30px_100px_rgba(0,0,0,0.22)]"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <div className="h-1.5 w-full bg-[#F0F0E9]">
              <motion.div
                className="h-full bg-[#00A87D]"
                animate={{
                  width: `${((currentStep + 1) / steps.length) * 100}%`,
                }}
                transition={{ duration: 0.3 }}
              />
            </div>

            <div className="px-6 pb-6 pt-6 sm:px-9 sm:pb-8 sm:pt-8">
              <div className="mb-8 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E7F7F1]">
                    <Sparkles size={18} className="text-[#00A87D]" />
                  </div>

                  <span className="text-[15px] font-extrabold tracking-[-0.04em] text-[#17231D]">
                    PredictAM
                  </span>
                </div>

                <span className="text-xs font-semibold text-[#89928C]">
                  {currentStep + 1} OF {steps.length}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="mb-6 flex h-[68px] w-[68px] items-center justify-center rounded-[22px] bg-[#E7F7F1]">
                    <StepIcon
                      size={30}
                      strokeWidth={1.8}
                      className="text-[#00A87D]"
                    />
                  </div>

                  <p className="mb-3 text-[10px] font-extrabold tracking-[0.16em] text-[#00A87D]">
                    STEP {step.number} · {step.eyebrow}
                  </p>

                  <h2
                    id="onboarding-title"
                    className="max-w-[390px] text-[30px] font-extrabold leading-[1.12] tracking-[-0.055em] text-[#17231D] sm:text-[36px]"
                  >
                    {step.title}
                  </h2>

                  <p className="mt-4 text-[14px] leading-7 text-[#737D76] sm:text-[15px]">
                    {step.description}
                  </p>

                  <div className="mt-7 space-y-3 rounded-2xl bg-[#F7F8F5] p-4 sm:p-5">
                    {step.highlights.map((highlight) => (
                      <div
                        key={highlight}
                        className="flex items-start gap-3"
                      >
                        <CheckCircle2
                          size={18}
                          className="mt-0.5 shrink-0 text-[#00A87D]"
                        />

                        <span className="text-[13px] font-medium leading-5 text-[#46534B]">
                          {highlight}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center gap-2 rounded-xl border border-[#DDF1E8] bg-[#F0FAF5] px-4 py-3">
                    <ArrowUpRight
                      size={17}
                      className="shrink-0 text-[#00A87D]"
                    />

                    <p className="text-xs leading-5 text-[#52665B]">
                      {step.detail}
                    </p>
                  </div>

                  {isLastStep && (
                    <p className="mt-4 text-center text-xs leading-5 text-[#89928C]">
                      You're ready to explore PredictAM and start building your forecasting reputation.
                    </p>
                  )}
                </motion.div>
              </AnimatePresence>

              <div className="mt-8 flex items-center justify-center gap-2">
                {steps.map((item, index) => (
                  <button
                    key={item.number}
                    type="button"
                    aria-label={`Go to step ${index + 1}`}
                    aria-current={
                      currentStep === index ? 'step' : undefined
                    }
                    onClick={() => setCurrentStep(index)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      currentStep === index
                        ? 'w-7 bg-[#00A87D]'
                        : 'w-1.5 bg-[#DDE2DC] hover:bg-[#AAB8AF]'
                    }`}
                  />
                ))}
              </div>

              <div className="mt-7 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleBack}
                  disabled={currentStep === 0}
                  className="inline-flex h-12 items-center gap-2 rounded-xl px-4 text-sm font-bold text-[#657169] transition hover:bg-[#F4F6F2] disabled:cursor-not-allowed disabled:opacity-0"
                >
                  <ArrowLeft size={16} />
                  Back
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#00A87D] px-6 text-sm font-bold text-white shadow-[0_7px_18px_rgba(0,168,125,0.2)] transition hover:bg-[#008F6B] active:scale-[0.98]"
                >
                  {isLastStep ? 'Continue to PredictAM' : 'Next'}
                  <ArrowRight size={17} />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default HowItWorksModal;
