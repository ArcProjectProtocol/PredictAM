
import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  CircleHelp,
  FileText,
  ImagePlus,
  Info,
  Plus,
  Save,
  ShieldCheck,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react'
import { Link } from 'react-router-dom'

const ARC_GRADIENT =
  'linear-gradient(180deg, #020D25 0%, #052449 48%, #082F52 75%, #3F6D8F 100%)'

const categories = [
  'AI & Technology',
  'Crypto & Finance',
  'Sports',
  'Politics & World',
  'Business',
  'Science',
  'Environment',
  'Entertainment',
  'Other',
]

type Outcome = {
  id: number
  name: string
}

type ForecastForm = {
  title: string
  question: string
  category: string
  resolutionDate: string
  sourceUrl: string
  description: string
  bannerUrl: string
  methodology: string
  evidenceRequired: boolean
  tags: string[]
}

const initialForm: ForecastForm = {
  title: '',
  question: '',
  category: '',
  resolutionDate: '',
  sourceUrl: '',
  description: '',
  bannerUrl: '',
  methodology: '',
  evidenceRequired: true,
  tags: [],
}

const initialOutcomes: Outcome[] = [
  { id: 1, name: 'Yes' },
  { id: 2, name: 'No' },
]

function CreatePage() {
  const [form, setForm] = useState<ForecastForm>(initialForm)
  const [outcomes, setOutcomes] = useState<Outcome[]>(initialOutcomes)
  const [tagInput, setTagInput] = useState('')
  const [activeStep, setActiveStep] = useState<'draft' | 'preview' | 'published'>('draft')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [savedDraft, setSavedDraft] = useState(false)

  const updateField = <K extends keyof ForecastForm>(
    field: K,
    value: ForecastForm[K],
  ) => {
    setForm((previous) => ({ ...previous, [field]: value }))
    setErrors((previous) => ({ ...previous, [field]: '' }))
    setSavedDraft(false)
  }

  const completedFields = useMemo(() => {
    const fields = [
      form.title.trim().length > 0,
      form.question.trim().length > 0,
      form.category.length > 0,
      form.resolutionDate.length > 0,
      form.sourceUrl.trim().length > 0,
      outcomes.every((outcome) => outcome.name.trim().length > 0),
    ]

    return fields.filter(Boolean).length
  }, [form, outcomes])

  const progress = Math.round((completedFields / 6) * 100)

  const addOutcome = () => {
    if (outcomes.length >= 8) return

    setOutcomes((previous) => [
      ...previous,
      {
        id: Date.now(),
        name: '',
      },
    ])
  }

  const removeOutcome = (id: number) => {
    if (outcomes.length <= 2) return

    setOutcomes((previous) =>
      previous.filter((outcome) => outcome.id !== id),
    )
  }

  const updateOutcome = (id: number, name: string) => {
    setOutcomes((previous) =>
      previous.map((outcome) =>
        outcome.id === id ? { ...outcome, name } : outcome,
      ),
    )
    setSavedDraft(false)
  }

  const addTag = () => {
    const tag = tagInput.trim().replace(/^#/, '')

    if (!tag || form.tags.length >= 10) return

    if (
      form.tags.some(
        (existing) => existing.toLowerCase() === tag.toLowerCase(),
      )
    ) {
      setTagInput('')
      return
    }

    updateField('tags', [...form.tags, tag])
    setTagInput('')
  }

  const removeTag = (tag: string) => {
    updateField(
      'tags',
      form.tags.filter((item) => item !== tag),
    )
  }

  const validateForm = () => {
    const nextErrors: Record<string, string> = {}

    if (!form.title.trim()) {
      nextErrors.title = 'Add a clear title for your forecast.'
    } else if (form.title.length > 140) {
      nextErrors.title = 'The title cannot exceed 140 characters.'
    }

    if (!form.question.trim()) {
      nextErrors.question = 'Write the question people will forecast.'
    } else if (form.question.length > 2000) {
      nextErrors.question = 'The question cannot exceed 2,000 characters.'
    }

    if (!form.category) {
      nextErrors.category = 'Choose a category.'
    }

    if (!form.resolutionDate) {
      nextErrors.resolutionDate = 'Choose a resolution date.'
    } else if (
      new Date(form.resolutionDate).getTime() <= Date.now()
    ) {
      nextErrors.resolutionDate = 'Choose a future resolution date.'
    }

    if (!form.sourceUrl.trim()) {
      nextErrors.sourceUrl = 'Add a reliable source for resolving this forecast.'
    } else {
      try {
        const url = new URL(form.sourceUrl)
        if (!['http:', 'https:'].includes(url.protocol)) {
          nextErrors.sourceUrl = 'Enter a valid HTTP or HTTPS URL.'
        }
      } catch {
        nextErrors.sourceUrl = 'Enter a valid source URL.'
      }
    }

    if (outcomes.length < 2 || outcomes.length > 8) {
      nextErrors.outcomes = 'A forecast needs between 2 and 8 outcomes.'
    } else if (outcomes.some((outcome) => !outcome.name.trim())) {
      nextErrors.outcomes = 'Give every outcome a name.'
    } else if (
      new Set(
        outcomes.map((outcome) => outcome.name.trim().toLowerCase()),
      ).size !== outcomes.length
    ) {
      nextErrors.outcomes = 'Each outcome must have a different name.'
    }

    setErrors(nextErrors)

    return Object.keys(nextErrors).length === 0
  }

  const handleSaveDraft = () => {
    setSavedDraft(true)
  }

  const handlePreview = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!validateForm()) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    setActiveStep('preview')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handlePublish = () => {
    // Frontend-only preview state.
    // Connect this action to the backend when publishing is implemented.
    setActiveStep('published')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const resetForm = () => {
    setForm(initialForm)
    setOutcomes(initialOutcomes)
    setErrors({})
    setTagInput('')
    setSavedDraft(false)
    setActiveStep('draft')
  }

  const inputClass =
    'w-full rounded-xl border border-[#E2E7ED] bg-white px-4 py-3 text-sm text-[#101B30] outline-none transition placeholder:text-[#A0AAB7] focus:border-[#3F6D8F] focus:ring-4 focus:ring-[#052449]/5'

  const labelClass =
    'mb-2 block text-[13px] font-bold text-[#26364B]'

  const errorClass = 'mt-1.5 text-xs font-medium text-red-500'

  const sectionClass =
    'rounded-2xl border border-[#E7EBF0] bg-white p-5 sm:p-7'

  const stepItems = [
    { id: 'draft', label: 'Draft', number: '01' },
    { id: 'preview', label: 'Preview', number: '02' },
    { id: 'published', label: 'Published', number: '03' },
  ] as const

  return (
    <main className="min-h-screen bg-[#F8F9FB] font-sans text-[#101B30]">
      <div className="mx-auto max-w-[1440px] px-4 pb-16 pt-7 sm:px-7 lg:px-10">

        {/* PAGE HEADER */}
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link
              to="/"
              className="mb-5 inline-flex items-center gap-2 text-xs font-bold text-[#718096] transition hover:text-[#052449]"
            >
              <ArrowLeft size={15} />
              Back to home
            </Link>

            <div className="flex items-center gap-2">
              <div
                className="flex size-9 items-center justify-center rounded-xl text-white"
                style={{ background: ARC_GRADIENT }}
              >
                <FileText size={17} />
              </div>

              <span className="text-xs font-bold uppercase tracking-[1.8px] text-[#718096]">
                Creator Studio
              </span>
            </div>

            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-[#101B30] sm:text-3xl">
              Create a forecast
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-[#718096]">
              Turn a question into a forecast. Give the community a clear
              question, reliable sources, and a transparent resolution process.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-xs font-bold text-[#26364B]">
                Forecast progress
              </p>
              <p className="mt-1 text-xs text-[#8793A3]">
                {completedFields} of 6 required sections
              </p>
            </div>

            <div className="relative flex size-14 items-center justify-center">
              <svg viewBox="0 0 44 44" className="size-14 -rotate-90">
                <circle
                  cx="22"
                  cy="22"
                  r="18"
                  fill="none"
                  stroke="#E7EBF0"
                  strokeWidth="4"
                />
                <circle
                  cx="22"
                  cy="22"
                  r="18"
                  fill="none"
                  stroke="#052449"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray={`${(progress / 100) * 113.1} 113.1`}
                />
              </svg>
              <span className="absolute text-[11px] font-extrabold text-[#052449]">
                {progress}%
              </span>
            </div>
          </div>
        </div>

        {/* CREATION STEPS */}
        <div className="mb-8 rounded-2xl border border-[#E7EBF0] bg-white p-4 sm:p-5">
          <div className="mx-auto flex max-w-2xl items-center justify-between">
            {stepItems.map((step, index) => {
              const isComplete =
                step.id === 'draft'
                  ? activeStep !== 'draft'
                  : step.id === 'preview'
                    ? activeStep === 'published'
                    : false

              const isActive = activeStep === step.id

              return (
                <div key={step.id} className="flex flex-1 items-center">
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <div
                      className={`flex size-9 shrink-0 items-center justify-center rounded-full text-xs font-extrabold transition ${
                        isActive || isComplete
                          ? 'text-white'
                          : 'border border-[#E2E7ED] bg-white text-[#9AA5B3]'
                      }`}
                      style={
                        isActive || isComplete
                          ? { background: ARC_GRADIENT }
                          : undefined
                      }
                    >
                      {isComplete ? <Check size={15} /> : step.number}
                    </div>

                    <span
                      className={`hidden text-xs font-bold sm:block ${
                        isActive || isComplete
                          ? 'text-[#052449]'
                          : 'text-[#9AA5B3]'
                      }`}
                    >
                      {step.label}
                    </span>
                  </div>

                  {index !== stepItems.length - 1 && (
                    <div
                      className={`mx-3 h-px flex-1 sm:mx-5 ${
                        isComplete ? 'bg-[#052449]' : 'bg-[#E7EBF0]'
                      }`}
                    />
                  )}
                </div>
              )
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">

          {/* DRAFT FORM */}
          {activeStep === 'draft' && (
            <motion.div
              key="draft"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_320px]"
            >
              <form onSubmit={handlePreview} className="space-y-6">

                {/* BASIC INFORMATION */}
                <section className={sectionClass}>
                  <div className="mb-6 flex items-start justify-between gap-4">
                    <div>
                      <div className="mb-2 flex items-center gap-2">
                        <span className="flex size-7 items-center justify-center rounded-lg bg-[#052449]/5 text-[#052449]">
                          <FileText size={15} />
                        </span>
                        <span className="text-[11px] font-extrabold uppercase tracking-[1.4px] text-[#8793A3]">
                          Step 01
                        </span>
                      </div>

                      <h2 className="text-lg font-extrabold text-[#101B30]">
                        Basic information
                      </h2>

                      <p className="mt-1 text-xs leading-5 text-[#8793A3]">
                        Start with a clear title and a question that can be resolved.
                      </p>
                    </div>

                    <span className="rounded-full bg-[#F1F4F7] px-3 py-1.5 text-[10px] font-bold text-[#718096]">
                      Required
                    </span>
                  </div>

                  <div className="space-y-5">
                    <div>
                      <label htmlFor="forecast-title" className={labelClass}>
                        Forecast title
                      </label>

                      <input
                        id="forecast-title"
                        value={form.title}
                        onChange={(event) =>
                          updateField('title', event.target.value)
                        }
                        maxLength={140}
                        placeholder="e.g. Will Bitcoin reach $150,000 in 2027?"
                        className={inputClass}
                      />

                      <div className="mt-1.5 flex justify-between gap-3">
                        {errors.title ? (
                          <span className={errorClass}>{errors.title}</span>
                        ) : (
                          <span className="text-xs text-[#9AA5B3]">
                            Make it specific, clear, and easy to understand.
                          </span>
                        )}

                        <span className="shrink-0 text-xs text-[#9AA5B3]">
                          {form.title.length}/140
                        </span>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="forecast-question" className={labelClass}>
                        Forecast question
                      </label>

                      <textarea
                        id="forecast-question"
                        value={form.question}
                        onChange={(event) =>
                          updateField('question', event.target.value)
                        }
                        maxLength={2000}
                        rows={4}
                        placeholder="Write the exact question that participants will forecast..."
                        className={`${inputClass} resize-y`}
                      />

                      <div className="mt-1.5 flex justify-between gap-3">
                        {errors.question ? (
                          <span className={errorClass}>{errors.question}</span>
                        ) : (
                          <span className="text-xs text-[#9AA5B3]">
                            Avoid vague wording or multiple interpretations.
                          </span>
                        )}

                        <span className="shrink-0 text-xs text-[#9AA5B3]">
                          {form.question.length}/2000
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="forecast-category" className={labelClass}>
                          Category
                        </label>

                        <div className="relative">
                          <select
                            id="forecast-category"
                            value={form.category}
                            onChange={(event) =>
                              updateField('category', event.target.value)
                            }
                            className={`${inputClass} appearance-none pr-10`}
                          >
                            <option value="">Select a category</option>
                            {categories.map((category) => (
                              <option key={category} value={category}>
                                {category}
                              </option>
                            ))}
                          </select>

                          <ChevronDown
                            size={16}
                            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#8793A3]"
                          />
                        </div>

                        {errors.category && (
                          <p className={errorClass}>{errors.category}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="resolution-date" className={labelClass}>
                          Resolution date
                        </label>

                        <input
                          id="resolution-date"
                          type="date"
                          value={form.resolutionDate}
                          min={new Date(Date.now() + 86400000)
                            .toISOString()
                            .split('T')[0]}
                          onChange={(event) =>
                            updateField('resolutionDate', event.target.value)
                          }
                          className={inputClass}
                        />

                        {errors.resolutionDate && (
                          <p className={errorClass}>{errors.resolutionDate}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </section>

                {/* OUTCOMES */}
                <section className={sectionClass}>
                  <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div>
                      <div className="mb-2 flex items-center gap-2">
                        <span className="flex size-7 items-center justify-center rounded-lg bg-[#052449]/5 text-[#052449]">
                          <CheckCircle2 size={15} />
                        </span>
                        <span className="text-[11px] font-extrabold uppercase tracking-[1.4px] text-[#8793A3]">
                          Step 02
                        </span>
                      </div>

                      <h2 className="text-lg font-extrabold text-[#101B30]">
                        Forecast outcomes
                      </h2>

                      <p className="mt-1 text-xs leading-5 text-[#8793A3]">
                        Define the possible outcomes participants can choose from.
                      </p>
                    </div>

                    <span className="rounded-full bg-[#F1F4F7] px-3 py-1.5 text-[10px] font-bold text-[#718096]">
                      {outcomes.length}/8 outcomes
                    </span>
                  </div>

                  <div className="space-y-3">
                    {outcomes.map((outcome, index) => (
                      <div
                        key={outcome.id}
                        className="flex items-center gap-3"
                      >
                        <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#F4F6F8] text-xs font-extrabold text-[#718096]">
                          {String(index + 1).padStart(2, '0')}
                        </div>

                        <input
                          value={outcome.name}
                          onChange={(event) =>
                            updateOutcome(outcome.id, event.target.value)
                          }
                          placeholder={`Outcome ${index + 1}`}
                          aria-label={`Outcome ${index + 1}`}
                          className={inputClass}
                        />

                        <button
                          type="button"
                          onClick={() => removeOutcome(outcome.id)}
                          disabled={outcomes.length <= 2}
                          aria-label={`Remove outcome ${index + 1}`}
                          className="flex size-10 shrink-0 items-center justify-center rounded-xl text-[#9AA5B3] transition hover:bg-red-50 hover:text-red-500 disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                  </div>

                  {errors.outcomes && (
                    <p className={errorClass}>{errors.outcomes}</p>
                  )}

                  <button
                    type="button"
                    onClick={addOutcome}
                    disabled={outcomes.length >= 8}
                    className="mt-4 inline-flex items-center gap-2 rounded-xl border border-dashed border-[#CBD4DF] px-4 py-3 text-xs font-bold text-[#052449] transition hover:border-[#052449] hover:bg-[#052449]/5 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Plus size={15} />
                    Add another outcome
                  </button>

                  <div className="mt-5 flex gap-2 rounded-xl bg-[#F5F7F9] p-3.5">
                    <Info size={16} className="mt-0.5 shrink-0 text-[#718096]" />
                    <p className="text-xs leading-5 text-[#718096]">
                      Use distinct outcomes that cover the possible resolutions.
                      Avoid overlapping or ambiguous options.
                    </p>
                  </div>
                </section>

                {/* RESOLUTION */}
                <section className={sectionClass}>
                  <div className="mb-6">
                    <div className="mb-2 flex items-center gap-2">
                      <span className="flex size-7 items-center justify-center rounded-lg bg-[#052449]/5 text-[#052449]">
                        <ShieldCheck size={15} />
                      </span>
                      <span className="text-[11px] font-extrabold uppercase tracking-[1.4px] text-[#8793A3]">
                        Step 03
                      </span>
                    </div>

                    <h2 className="text-lg font-extrabold text-[#101B30]">
                      Resolution and evidence
                    </h2>

                    <p className="mt-1 text-xs leading-5 text-[#8793A3]">
                      Explain how the final outcome will be determined.
                    </p>
                  </div>

                  <div className="space-y-5">
                    <div>
                      <label htmlFor="source-url" className={labelClass}>
                        Primary resolution source
                      </label>

                      <input
                        id="source-url"
                        type="url"
                        value={form.sourceUrl}
                        onChange={(event) =>
                          updateField('sourceUrl', event.target.value)
                        }
                        placeholder="https://example.com/official-data"
                        className={inputClass}
                      />

                      {errors.sourceUrl ? (
                        <p className={errorClass}>{errors.sourceUrl}</p>
                      ) : (
                        <p className="mt-1.5 text-xs text-[#9AA5B3]">
                          Use an official website, reliable publication, or verifiable data source.
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="methodology" className={labelClass}>
                        Resolution methodology
                      </label>

                      <textarea
                        id="methodology"
                        value={form.methodology}
                        onChange={(event) =>
                          updateField('methodology', event.target.value)
                        }
                        rows={4}
                        placeholder="Describe exactly what evidence determines each outcome, including edge cases..."
                        className={`${inputClass} resize-y`}
                      />

                      <p className="mt-1.5 text-xs text-[#9AA5B3]">
                        Be precise about dates, thresholds, time zones, and edge cases.
                      </p>
                    </div>

                    <div className="flex items-start justify-between gap-4 rounded-xl border border-[#E7EBF0] p-4">
                      <div className="flex gap-3">
                        <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#052449]/5 text-[#052449]">
                          <ShieldCheck size={17} />
                        </div>

                        <div>
                          <p className="text-sm font-bold text-[#26364B]">
                            Require supporting evidence
                          </p>
                          <p className="mt-1 text-xs leading-5 text-[#8793A3]">
                            Require evidence to support the final resolution.
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        role="switch"
                        aria-checked={form.evidenceRequired}
                        onClick={() =>
                          updateField(
                            'evidenceRequired',
                            !form.evidenceRequired,
                          )
                        }
                        className={`relative mt-1 h-6 w-11 shrink-0 rounded-full transition ${
                          form.evidenceRequired
                            ? 'bg-[#052449]'
                            : 'bg-[#D5DCE5]'
                        }`}
                      >
                        <span
                          className={`absolute top-1 size-4 rounded-full bg-white shadow-sm transition ${
                            form.evidenceRequired ? 'left-6' : 'left-1'
                          }`}
                        />
                      </button>
                    </div>
                  </div>
                </section>

                {/* SUPPORTING INFORMATION */}
                <section className={sectionClass}>
                  <div className="mb-6">
                    <div className="mb-2 flex items-center gap-2">
                      <span className="flex size-7 items-center justify-center rounded-lg bg-[#052449]/5 text-[#052449]">
                        <Sparkles size={15} />
                      </span>
                      <span className="text-[11px] font-extrabold uppercase tracking-[1.4px] text-[#8793A3]">
                        Step 04
                      </span>
                    </div>

                    <h2 className="text-lg font-extrabold text-[#101B30]">
                      Supporting information
                    </h2>

                    <p className="mt-1 text-xs leading-5 text-[#8793A3]">
                      Give participants more context before they make a forecast.
                    </p>
                  </div>

                  <div className="space-y-5">
                    <div>
                      <label htmlFor="description" className={labelClass}>
                        Description
                        <span className="ml-2 font-medium text-[#9AA5B3]">
                          Optional
                        </span>
                      </label>

                      <textarea
                        id="description"
                        value={form.description}
                        onChange={(event) =>
                          updateField('description', event.target.value)
                        }
                        rows={5}
                        placeholder="Add background information, relevant context, and anything participants should know..."
                        className={`${inputClass} resize-y`}
                      />
                    </div>

                    <div>
                      <label htmlFor="banner-url" className={labelClass}>
                        Banner image URL
                        <span className="ml-2 font-medium text-[#9AA5B3]">
                          Optional
                        </span>
                      </label>

                      <div className="relative">
                        <ImagePlus
                          size={16}
                          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#9AA5B3]"
                        />
                        <input
                          id="banner-url"
                          type="url"
                          value={form.bannerUrl}
                          onChange={(event) =>
                            updateField('bannerUrl', event.target.value)
                          }
                          placeholder="https://example.com/image.jpg"
                          className={`${inputClass} pl-11`}
                        />
                      </div>

                      <p className="mt-1.5 text-xs text-[#9AA5B3]">
                        Add a publicly accessible image URL for your forecast cover.
                      </p>
                    </div>

                    <div>
                      <label htmlFor="forecast-tags" className={labelClass}>
                        Tags
                        <span className="ml-2 font-medium text-[#9AA5B3]">
                          Up to 10
                        </span>
                      </label>

                      <div className="flex gap-2">
                        <input
                          id="forecast-tags"
                          value={tagInput}
                          onChange={(event) =>
                            setTagInput(event.target.value)
                          }
                          onKeyDown={(event) => {
                            if (event.key === 'Enter') {
                              event.preventDefault()
                              addTag()
                            }
                          }}
                          placeholder="Add a topic tag..."
                          disabled={form.tags.length >= 10}
                          className={inputClass}
                        />

                        <button
                          type="button"
                          onClick={addTag}
                          disabled={
                            !tagInput.trim() || form.tags.length >= 10
                          }
                          className="flex shrink-0 items-center justify-center gap-2 rounded-xl px-4 text-xs font-bold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                          style={{ background: ARC_GRADIENT }}
                        >
                          <Plus size={15} />
                          Add
                        </button>
                      </div>

                      {form.tags.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {form.tags.map((tag) => (
                            <span
                              key={tag}
                              className="inline-flex items-center gap-2 rounded-full bg-[#F0F3F7] px-3 py-2 text-xs font-bold text-[#526174]"
                            >
                              #{tag}
                              <button
                                type="button"
                                onClick={() => removeTag(tag)}
                                aria-label={`Remove ${tag} tag`}
                                className="text-[#8793A3] transition hover:text-red-500"
                              >
                                <X size={13} />
                              </button>
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </section>

                {/* FORM ACTIONS */}
                <div className="flex flex-col-reverse justify-between gap-3 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    onClick={handleSaveDraft}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#E0E6ED] bg-white px-5 text-sm font-bold text-[#526174] transition hover:border-[#052449] hover:text-[#052449]"
                  >
                    {savedDraft ? <Check size={16} /> : <Save size={16} />}
                    {savedDraft ? 'Draft saved locally' : 'Save draft'}
                  </button>

                  <button
                    type="submit"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-xl px-6 text-sm font-bold text-white shadow-[0_5px_15px_rgba(2,13,37,0.13)] transition hover:-translate-y-0.5 hover:shadow-lg"
                    style={{ background: ARC_GRADIENT }}
                  >
                    Preview forecast
                    <ArrowRight size={16} />
                  </button>
                </div>
              </form>

              {/* RIGHT SIDEBAR */}
              <aside className="space-y-5 xl:sticky xl:top-28">
                <div className="overflow-hidden rounded-2xl border border-[#E7EBF0] bg-white">
                  <div
                    className="p-5 text-white"
                    style={{ background: ARC_GRADIENT }}
                  >
                    <div className="mb-3 flex size-9 items-center justify-center rounded-xl bg-white/10">
                      <Sparkles size={18} />
                    </div>

                    <h3 className="text-base font-extrabold">
                      Create with clarity
                    </h3>

                    <p className="mt-2 text-xs leading-5 text-white/70">
                      Strong forecasts are specific, measurable, and easy to resolve.
                    </p>
                  </div>

                  <div className="space-y-4 p-5">
                    {[
                      'Ask one clear question',
                      'Define distinct outcomes',
                      'Choose a reliable source',
                      'Explain the resolution rules',
                    ].map((item, index) => (
                      <div key={item} className="flex items-center gap-3">
                        <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-[#F1F4F7] text-[10px] font-extrabold text-[#718096]">
                          0{index + 1}
                        </span>
                        <span className="text-xs font-semibold text-[#526174]">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-[#E7EBF0] bg-white p-5">
                  <div className="flex items-center gap-2">
                    <CircleHelp size={17} className="text-[#052449]" />
                    <h3 className="text-sm font-extrabold text-[#26364B]">
                      Creator guidelines
                    </h3>
                  </div>

                  <ul className="mt-4 space-y-3 text-xs leading-5 text-[#718096]">
                    <li>• Keep questions neutral and unambiguous.</li>
                    <li>• Use sources that anyone can independently verify.</li>
                    <li>• Avoid changing the meaning after participants have responded.</li>
                    <li>• Explain how unexpected situations will be handled.</li>
                  </ul>

                  <div className="mt-5 border-t border-[#EDF0F3] pt-4">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#9AA5B3]">
                      Built on Arc
                    </p>
                    <p className="mt-1 text-xs leading-5 text-[#718096]">
                      PredictAM is designed around transparent forecasts and creator reputation.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-[#E7EBF0] bg-[#F1F4F7] p-4">
                  <Info size={16} className="mt-0.5 shrink-0 text-[#718096]" />
                  <p className="text-[11px] leading-5 text-[#718096]">
                    Your work stays in this page until the publishing backend is connected.
                    Saving a draft here does not submit anything on-chain.
                  </p>
                </div>
              </aside>
            </motion.div>
          )}

          {/* PREVIEW */}
          {activeStep === 'preview' && (
            <motion.div
              key="preview"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mx-auto max-w-3xl"
            >
              <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h2 className="text-xl font-extrabold text-[#101B30]">
                    Review your forecast
                  </h2>
                  <p className="mt-1 text-sm text-[#8793A3]">
                    This is how your forecast will appear before publishing.
                  </p>
                </div>

                <span className="w-fit rounded-full bg-[#F1F4F7] px-3 py-1.5 text-xs font-bold text-[#526174]">
                  Preview mode
                </span>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#E7EBF0] bg-white shadow-sm">
                {form.bannerUrl && (
                  <img
                    src={form.bannerUrl}
                    alt=""
                    className="h-48 w-full object-cover"
                    onError={(event) => {
                      event.currentTarget.style.display = 'none'
                    }}
                  />
                )}

                <div className="p-6 sm:p-8">
                  <div className="mb-5 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#F1F4F7] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#526174]">
                      {form.category}
                    </span>

                    <span className="rounded-full bg-[#F1F4F7] px-3 py-1.5 text-[10px] font-bold text-[#718096]">
                      Draft preview
                    </span>
                  </div>

                  <h1 className="text-2xl font-extrabold leading-tight tracking-tight text-[#101B30] sm:text-3xl">
                    {form.title}
                  </h1>

                  <p className="mt-4 text-sm leading-7 text-[#526174]">
                    {form.question}
                  </p>

                  {form.description && (
                    <div className="mt-6 rounded-xl bg-[#F8F9FB] p-4">
                      <h3 className="text-xs font-extrabold text-[#26364B]">
                        About this forecast
                      </h3>
                      <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-[#718096]">
                        {form.description}
                      </p>
                    </div>
                  )}

                  <div className="mt-7">
                    <h3 className="mb-3 text-sm font-extrabold text-[#26364B]">
                      Available outcomes
                    </h3>

                    <div className="grid gap-3 sm:grid-cols-2">
                      {outcomes.map((outcome, index) => (
                        <div
                          key={outcome.id}
                          className="flex items-center gap-3 rounded-xl border border-[#E7EBF0] p-4"
                        >
                          <span className="flex size-8 items-center justify-center rounded-lg bg-[#F1F4F7] text-xs font-extrabold text-[#718096]">
                            {index + 1}
                          </span>
                          <span className="text-sm font-bold text-[#26364B]">
                            {outcome.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 grid gap-4 border-t border-[#EDF0F3] pt-6 sm:grid-cols-2">
                    <div>
                      <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#9AA5B3]">
                        Resolution date
                      </p>
                      <p className="mt-2 text-sm font-bold text-[#26364B]">
                        {new Date(
                          `${form.resolutionDate}T00:00:00`,
                        ).toLocaleDateString(undefined, {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </p>
                    </div>

                    <div>
                      <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#9AA5B3]">
                        Evidence requirement
                      </p>
                      <p className="mt-2 text-sm font-bold text-[#26364B]">
                        {form.evidenceRequired ? 'Required' : 'Not required'}
                      </p>
                    </div>
                  </div>

                  {form.methodology && (
                    <div className="mt-6 border-t border-[#EDF0F3] pt-6">
                      <h3 className="text-sm font-extrabold text-[#26364B]">
                        Resolution methodology
                      </h3>
                      <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-[#718096]">
                        {form.methodology}
                      </p>
                    </div>
                  )}

                  <div className="mt-6 border-t border-[#EDF0F3] pt-6">
                    <h3 className="text-xs font-extrabold text-[#26364B]">
                      Primary source
                    </h3>
                    <a
                      href={form.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-flex items-center gap-2 break-all text-sm font-semibold text-[#3F6D8F] hover:underline"
                    >
                      {form.sourceUrl}
                      <ArrowUpRight size={14} className="shrink-0" />
                    </a>
                  </div>

                  {form.tags.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-2">
                      {form.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[#F1F4F7] px-3 py-1.5 text-xs font-bold text-[#526174]"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6 flex flex-col-reverse justify-between gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setActiveStep('draft')}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#E0E6ED] bg-white px-5 text-sm font-bold text-[#526174] transition hover:border-[#052449] hover:text-[#052449]"
                >
                  <ArrowLeft size={16} />
                  Edit forecast
                </button>

                <button
                  type="button"
                  onClick={handlePublish}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl px-6 text-sm font-bold text-white transition hover:-translate-y-0.5"
                  style={{ background: ARC_GRADIENT }}
                >
                  Continue to publish
                  <ArrowRight size={16} />
                </button>
              </div>

              <p className="mt-4 text-center text-xs leading-5 text-[#9AA5B3]">
                Publishing is currently a frontend preview. No forecast will be submitted to the network.
              </p>
            </motion.div>
          )}

          {/* PUBLISHED PLACEHOLDER */}
          {activeStep === 'published' && (
            <motion.div
              key="published"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mx-auto max-w-xl rounded-2xl border border-[#E7EBF0] bg-white px-6 py-12 text-center sm:px-10"
            >
              <div
                className="mx-auto flex size-16 items-center justify-center rounded-2xl text-white"
                style={{ background: ARC_GRADIENT }}
              >
                <CheckCircle2 size={30} />
              </div>

              <span className="mt-6 inline-flex rounded-full bg-[#F1F4F7] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#526174]">
                Preview complete
              </span>

              <h2 className="mt-4 text-2xl font-extrabold text-[#101B30]">
                Your forecast is ready
              </h2>

              <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-[#718096]">
                Your forecast has passed the local preview flow. Publishing
                will become available when the backend and on-chain integration
                are connected.
              </p>

              <div className="mt-7 rounded-xl bg-[#F8F9FB] p-4 text-left">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#9AA5B3]">
                  Forecast title
                </p>
                <p className="mt-2 text-sm font-bold text-[#26364B]">
                  {form.title}
                </p>
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setActiveStep('preview')}
                  className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-[#E0E6ED] text-sm font-bold text-[#526174] transition hover:border-[#052449] hover:text-[#052449]"
                >
                  <ArrowLeft size={15} />
                  Back to preview
                </button>

                <button
                  type="button"
                  onClick={resetForm}
                  className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold text-white transition hover:opacity-90"
                  style={{ background: ARC_GRADIENT }}
                >
                  <Plus size={16} />
                  Create another
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  )
}

export default CreatePage
