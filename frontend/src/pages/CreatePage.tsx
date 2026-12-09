
import { useState } from 'react'
import type { FormEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  CircleHelp,
  FileText,
  Globe,
  Info,
  Send,
  ShieldCheck,
  Sparkles,
  User,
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

type ApplicationForm = {
  fullName: string
  email: string
  username: string
  experience: string
  primaryCategory: string
  additionalCategories: string[]
  profileUrl: string
  forecastIdea: string
  motivation: string
  guidelinesAccepted: boolean
}

const initialForm: ApplicationForm = {
  fullName: '',
  email: '',
  username: '',
  experience: '',
  primaryCategory: '',
  additionalCategories: [],
  profileUrl: '',
  forecastIdea: '',
  motivation: '',
  guidelinesAccepted: false,
}

function CreatePage() {
  const [form, setForm] = useState<ApplicationForm>(initialForm)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)

  const updateField = <K extends keyof ApplicationForm>(
    field: K,
    value: ApplicationForm[K],
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }))

    setErrors((previous) => ({
      ...previous,
      [field]: '',
    }))
  }

  const toggleCategory = (category: string) => {
    setForm((previous) => {
      const exists = previous.additionalCategories.includes(category)

      return {
        ...previous,
        additionalCategories: exists
          ? previous.additionalCategories.filter((item) => item !== category)
          : [...previous.additionalCategories, category],
      }
    })
  }

  const validateForm = () => {
    const nextErrors: Record<string, string> = {}

    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Enter your full name.'
    }

    if (!form.email.trim()) {
      nextErrors.email = 'Enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Enter a valid email address.'
    }

    if (!form.username.trim()) {
      nextErrors.username = 'Enter your PredictAM username.'
    }

    if (!form.experience) {
      nextErrors.experience = 'Select your experience level.'
    }

    if (!form.primaryCategory) {
      nextErrors.primaryCategory = 'Choose your main forecasting category.'
    }

    if (!form.forecastIdea.trim()) {
      nextErrors.forecastIdea = 'Share an example of a forecast you would create.'
    } else if (form.forecastIdea.trim().length < 20) {
      nextErrors.forecastIdea =
        'Please provide a little more detail about your forecast idea.'
    }

    if (!form.motivation.trim()) {
      nextErrors.motivation = 'Tell us why you want to become a creator.'
    } else if (form.motivation.trim().length < 30) {
      nextErrors.motivation =
        'Please provide a little more detail.'
    }

    if (!form.guidelinesAccepted) {
      nextErrors.guidelinesAccepted =
        'You must agree to the creator guidelines before applying.'
    }

    if (form.profileUrl.trim()) {
      try {
        const url = new URL(form.profileUrl)

        if (!['http:', 'https:'].includes(url.protocol)) {
          nextErrors.profileUrl = 'Enter a valid profile URL.'
        }
      } catch {
        nextErrors.profileUrl = 'Enter a valid profile URL.'
      }
    }

    setErrors(nextErrors)

    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!validateForm()) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    // Frontend-only confirmation.
    // Connect this submission to the creator application API when available.
    setSubmitted(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const resetForm = () => {
    setForm(initialForm)
    setErrors({})
    setSubmitted(false)
  }

  const inputClass =
    'w-full rounded-xl border border-[#E2E7ED] bg-white px-4 py-3 text-sm text-[#101B30] outline-none transition placeholder:text-[#A0AAB7] focus:border-[#3F6D8F] focus:ring-4 focus:ring-[#052449]/5'

  const labelClass =
    'mb-2 block text-[13px] font-bold text-[#26364B]'

  const errorClass = 'mt-1.5 text-xs font-medium text-red-500'

  const sectionClass =
    'rounded-2xl border border-[#E7EBF0] bg-white p-5 sm:p-7'

  return (
    <main className="min-h-screen bg-[#F8F9FB] font-sans text-[#101B30]">
      <div className="mx-auto max-w-[1440px] px-4 pb-16 pt-7 sm:px-7 lg:px-10">

        {!submitted ? (
          <AnimatePresence mode="wait">
            <motion.div
              key="application"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {/* PAGE HEADER */}
              <div className="mb-8">
                <Link
                  to="/app"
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
                    <Sparkles size={17} />
                  </div>

                  <span className="text-xs font-bold uppercase tracking-[1.8px] text-[#718096]">
                    Creator Programme
                  </span>
                </div>

                <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-[#101B30] sm:text-3xl">
                  Apply for Creator Access
                </h1>

                <p className="mt-2 max-w-2xl text-sm leading-6 text-[#718096]">
                  Have meaningful questions you want the community to explore?
                  Apply to become a PredictAM creator. Once your application is
                  reviewed and approved, you'll be able to create and publish
                  forecasts.
                </p>
              </div>

              {/* APPLICATION NOTICE */}
              <div className="mb-8 flex items-start gap-3 rounded-2xl border border-[#DCE5EF] bg-white p-5">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#052449]/5 text-[#052449]">
                  <ShieldCheck size={19} />
                </div>

                <div>
                  <h2 className="text-sm font-extrabold text-[#26364B]">
                    Creator access requires approval
                  </h2>
                  <p className="mt-1 text-xs leading-5 text-[#718096]">
                    Every application is reviewed before Creator access is
                    granted. Submitting this form does not automatically give
                    you permission to create or publish forecasts.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">

                {/* APPLICATION FORM */}
                <form onSubmit={handleSubmit} className="space-y-6">

                  {/* PERSONAL INFORMATION */}
                  <section className={sectionClass}>
                    <div className="mb-6">
                      <div className="mb-2 flex items-center gap-2">
                        <span className="flex size-7 items-center justify-center rounded-lg bg-[#052449]/5 text-[#052449]">
                          <User size={15} />
                        </span>

                        <span className="text-[11px] font-extrabold uppercase tracking-[1.4px] text-[#8793A3]">
                          Step 01
                        </span>
                      </div>

                      <h2 className="text-lg font-extrabold text-[#101B30]">
                        Personal information
                      </h2>

                      <p className="mt-1 text-xs leading-5 text-[#8793A3]">
                        Tell us a little about yourself.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="full-name" className={labelClass}>
                          Full name
                        </label>

                        <input
                          id="full-name"
                          value={form.fullName}
                          onChange={(event) =>
                            updateField('fullName', event.target.value)
                          }
                          placeholder="Your full name"
                          className={inputClass}
                        />

                        {errors.fullName && (
                          <p className={errorClass}>{errors.fullName}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="email" className={labelClass}>
                          Email address
                        </label>

                        <input
                          id="email"
                          type="email"
                          value={form.email}
                          onChange={(event) =>
                            updateField('email', event.target.value)
                          }
                          placeholder="you@example.com"
                          className={inputClass}
                        />

                        {errors.email && (
                          <p className={errorClass}>{errors.email}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="username" className={labelClass}>
                          PredictAM username
                        </label>

                        <input
                          id="username"
                          value={form.username}
                          onChange={(event) =>
                            updateField('username', event.target.value)
                          }
                          placeholder="@username"
                          className={inputClass}
                        />

                        {errors.username && (
                          <p className={errorClass}>{errors.username}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="experience" className={labelClass}>
                          Forecasting experience
                        </label>

                        <div className="relative">
                          <select
                            id="experience"
                            value={form.experience}
                            onChange={(event) =>
                              updateField('experience', event.target.value)
                            }
                            className={`${inputClass} appearance-none pr-10`}
                          >
                            <option value="">Select your experience</option>
                            <option value="Beginner">Beginner</option>
                            <option value="Some experience">Some experience</option>
                            <option value="Experienced">Experienced</option>
                            <option value="Professional">Professional</option>
                          </select>

                          <ChevronDown
                            size={16}
                            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#8793A3]"
                          />
                        </div>

                        {errors.experience && (
                          <p className={errorClass}>{errors.experience}</p>
                        )}
                      </div>
                    </div>
                  </section>

                  {/* CREATOR INTEREST */}
                  <section className={sectionClass}>
                    <div className="mb-6">
                      <div className="mb-2 flex items-center gap-2">
                        <span className="flex size-7 items-center justify-center rounded-lg bg-[#052449]/5 text-[#052449]">
                          <Sparkles size={15} />
                        </span>

                        <span className="text-[11px] font-extrabold uppercase tracking-[1.4px] text-[#8793A3]">
                          Step 02
                        </span>
                      </div>

                      <h2 className="text-lg font-extrabold text-[#101B30]">
                        Your creator interests
                      </h2>

                      <p className="mt-1 text-xs leading-5 text-[#8793A3]">
                        Tell us which subjects you would like to cover.
                      </p>
                    </div>

                    <div>
                      <label htmlFor="primary-category" className={labelClass}>
                        Primary forecasting category
                      </label>

                      <div className="relative">
                        <select
                          id="primary-category"
                          value={form.primaryCategory}
                          onChange={(event) =>
                            updateField('primaryCategory', event.target.value)
                          }
                          className={`${inputClass} appearance-none pr-10`}
                        >
                          <option value="">Choose your main category</option>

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

                      {errors.primaryCategory && (
                        <p className={errorClass}>{errors.primaryCategory}</p>
                      )}
                    </div>

                    <div className="mt-5">
                      <label className={labelClass}>
                        Other categories you are interested in
                        <span className="ml-2 font-medium text-[#9AA5B3]">
                          Optional
                        </span>
                      </label>

                      <div className="flex flex-wrap gap-2">
                        {categories
                          .filter((category) => category !== form.primaryCategory)
                          .map((category) => {
                            const selected =
                              form.additionalCategories.includes(category)

                            return (
                              <button
                                key={category}
                                type="button"
                                onClick={() => toggleCategory(category)}
                                className={`rounded-full border px-3 py-2 text-xs font-semibold transition ${
                                  selected
                                    ? 'border-[#052449] bg-[#052449]/5 text-[#052449]'
                                    : 'border-[#E2E7ED] bg-white text-[#718096] hover:border-[#9AAABD]'
                                }`}
                              >
                                {selected && (
                                  <Check size={12} className="mr-1 inline" />
                                )}
                                {category}
                              </button>
                            )
                          })}
                      </div>
                    </div>

                    <div className="mt-5">
                      <label htmlFor="profile-url" className={labelClass}>
                        Website or social profile
                        <span className="ml-2 font-medium text-[#9AA5B3]">
                          Optional
                        </span>
                      </label>

                      <div className="relative">
                        <Globe
                          size={16}
                          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#9AA5B3]"
                        />

                        <input
                          id="profile-url"
                          type="url"
                          value={form.profileUrl}
                          onChange={(event) =>
                            updateField('profileUrl', event.target.value)
                          }
                          placeholder="https://yourwebsite.com"
                          className={`${inputClass} pl-11`}
                        />
                      </div>

                      {errors.profileUrl && (
                        <p className={errorClass}>{errors.profileUrl}</p>
                      )}
                    </div>
                  </section>

                  {/* CREATOR PROPOSAL */}
                  <section className={sectionClass}>
                    <div className="mb-6">
                      <div className="mb-2 flex items-center gap-2">
                        <span className="flex size-7 items-center justify-center rounded-lg bg-[#052449]/5 text-[#052449]">
                          <FileText size={15} />
                        </span>

                        <span className="text-[11px] font-extrabold uppercase tracking-[1.4px] text-[#8793A3]">
                          Step 03
                        </span>
                      </div>

                      <h2 className="text-lg font-extrabold text-[#101B30]">
                        Your creator proposal
                      </h2>

                      <p className="mt-1 text-xs leading-5 text-[#8793A3]">
                        Help us understand the forecasts you want to bring to PredictAM.
                      </p>
                    </div>

                    <div className="space-y-5">
                      <div>
                        <label htmlFor="forecast-idea" className={labelClass}>
                          Example forecast idea
                        </label>

                        <textarea
                          id="forecast-idea"
                          value={form.forecastIdea}
                          onChange={(event) =>
                            updateField('forecastIdea', event.target.value)
                          }
                          rows={4}
                          maxLength={1500}
                          placeholder="Example: Will Bitcoin reach $150,000 before the end of 2027? Explain how you would define and resolve this forecast..."
                          className={`${inputClass} resize-y`}
                        />

                        <div className="mt-1.5 flex justify-between gap-3">
                          {errors.forecastIdea ? (
                            <span className={errorClass}>
                              {errors.forecastIdea}
                            </span>
                          ) : (
                            <span className="text-xs text-[#9AA5B3]">
                              Give us an idea of the questions you would publish.
                            </span>
                          )}

                          <span className="shrink-0 text-xs text-[#9AA5B3]">
                            {form.forecastIdea.length}/1500
                          </span>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="motivation" className={labelClass}>
                          Why do you want to become a creator?
                        </label>

                        <textarea
                          id="motivation"
                          value={form.motivation}
                          onChange={(event) =>
                            updateField('motivation', event.target.value)
                          }
                          rows={5}
                          maxLength={2000}
                          placeholder="Tell us about your interests, knowledge, experience, and what you hope to contribute to the PredictAM community..."
                          className={`${inputClass} resize-y`}
                        />

                        <div className="mt-1.5 flex justify-between gap-3">
                          {errors.motivation ? (
                            <span className={errorClass}>
                              {errors.motivation}
                            </span>
                          ) : (
                            <span className="text-xs text-[#9AA5B3]">
                              Explain what makes you a good fit for the Creator Programme.
                            </span>
                          )}

                          <span className="shrink-0 text-xs text-[#9AA5B3]">
                            {form.motivation.length}/2000
                          </span>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* GUIDELINES */}
                  <section className={sectionClass}>
                    <div className="mb-5 flex items-center gap-2">
                      <ShieldCheck size={18} className="text-[#052449]" />

                      <h2 className="text-base font-extrabold text-[#101B30]">
                        Creator guidelines
                      </h2>
                    </div>

                    <div className="space-y-3 rounded-xl bg-[#F8F9FB] p-4">
                      {[
                        'Create clear, neutral, and unambiguous forecast questions.',
                        'Use reliable sources that participants can independently verify.',
                        'Define transparent resolution criteria before publishing.',
                        'Treat participants fairly and avoid misleading information.',
                      ].map((item) => (
                        <div key={item} className="flex items-start gap-2.5">
                          <CheckCircle2
                            size={15}
                            className="mt-0.5 shrink-0 text-[#052449]"
                          />

                          <p className="text-xs leading-5 text-[#718096]">
                            {item}
                          </p>
                        </div>
                      ))}
                    </div>

                    <label className="mt-5 flex cursor-pointer items-start gap-3">
                      <input
                        type="checkbox"
                        checked={form.guidelinesAccepted}
                        onChange={(event) =>
                          updateField(
                            'guidelinesAccepted',
                            event.target.checked,
                          )
                        }
                        className="mt-1 size-4 shrink-0 accent-[#052449]"
                      />

                      <span className="text-xs leading-5 text-[#526174]">
                        I have read and agree to follow the PredictAM Creator
                        Guidelines. I understand that submitting an application
                        does not guarantee Creator access.
                      </span>
                    </label>

                    {errors.guidelinesAccepted && (
                      <p className={errorClass}>
                        {errors.guidelinesAccepted}
                      </p>
                    )}
                  </section>

                  {/* SUBMIT */}
                  <div className="flex flex-col-reverse justify-between gap-3 sm:flex-row sm:items-center">
                    <Link
                      to="/"
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#E0E6ED] bg-white px-5 text-sm font-bold text-[#526174] transition hover:border-[#052449] hover:text-[#052449]"
                    >
                      <ArrowLeft size={16} />
                      Back to home
                    </Link>

                    <button
                      type="submit"
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-xl px-6 text-sm font-bold text-white shadow-[0_5px_15px_rgba(2,13,37,0.13)] transition hover:-translate-y-0.5 hover:shadow-lg"
                      style={{ background: ARC_GRADIENT }}
                    >
                      Submit application
                      <Send size={15} />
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
                        Bring your perspective to PredictAM
                      </h3>

                      <p className="mt-2 text-xs leading-5 text-white/70">
                        Help the community explore important questions,
                        understand different perspectives, and follow what
                        happens next.
                      </p>
                    </div>

                    <div className="space-y-4 p-5">
                      {[
                        'Share meaningful questions',
                        'Bring expertise to your topics',
                        'Define clear resolution criteria',
                        'Build your creator reputation',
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
                        What happens next?
                      </h3>
                    </div>

                    <div className="mt-5 space-y-5">
                      {[
                        {
                          number: '01',
                          title: 'Submit your application',
                          description: 'Tell us about yourself and your creator interests.',
                        },
                        {
                          number: '02',
                          title: 'Application review',
                          description: 'The PredictAM team reviews your application.',
                        },
                        {
                          number: '03',
                          title: 'Access decision',
                          description: 'You receive an update about your application.',
                        },
                        {
                          number: '04',
                          title: 'Start creating',
                          description: 'Approved creators receive access to publish forecasts.',
                        },
                      ].map((step) => (
                        <div key={step.number} className="flex gap-3">
                          <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-[#F1F4F7] text-[10px] font-extrabold text-[#718096]">
                            {step.number}
                          </span>

                          <div>
                            <p className="text-xs font-bold text-[#26364B]">
                              {step.title}
                            </p>

                            <p className="mt-1 text-[11px] leading-5 text-[#8793A3]">
                              {step.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-2xl border border-[#E7EBF0] bg-[#F1F4F7] p-4">
                    <Info size={16} className="mt-0.5 shrink-0 text-[#718096]" />

                    <p className="text-[11px] leading-5 text-[#718096]">
                      Creator access is subject to review and approval.
                      Applying does not automatically enable forecast creation.
                    </p>
                  </div>
                </aside>
              </div>
            </motion.div>
          </AnimatePresence>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key="confirmation"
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
                Application form completed
              </span>

              <h2 className="mt-4 text-2xl font-extrabold text-[#101B30]">
                Your application is ready
              </h2>

              <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-[#718096]">
                Thank you for your interest in becoming a PredictAM creator.
                Your application has passed the frontend validation flow.
                Once the application backend is connected, it can be submitted
                for review.
              </p>

              <div className="mt-7 rounded-xl bg-[#F8F9FB] p-5 text-left">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#9AA5B3]">
                  Applicant
                </p>

                <p className="mt-2 text-sm font-bold text-[#26364B]">
                  {form.fullName}
                </p>

                <p className="mt-1 text-xs text-[#718096]">
                  {form.email}
                </p>

                <div className="my-4 border-t border-[#E7EBF0]" />

                <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#9AA5B3]">
                  Primary category
                </p>

                <p className="mt-2 text-sm font-bold text-[#26364B]">
                  {form.primaryCategory}
                </p>

                <div className="my-4 border-t border-[#E7EBF0]" />

                <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#9AA5B3]">
                  Application status
                </p>

                <p className="mt-2 text-sm font-bold text-[#526174]">
                  Awaiting submission and review
                </p>
              </div>

              <p className="mt-5 text-xs leading-5 text-[#9AA5B3]">
                Creator access is only granted after the PredictAM team
                reviews and approves an application.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/"
                  className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-[#E0E6ED] text-sm font-bold text-[#526174] transition hover:border-[#052449] hover:text-[#052449]"
                >
                  <ArrowLeft size={15} />
                  Back to home
                </Link>

                <button
                  type="button"
                  onClick={resetForm}
                  className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold text-white transition hover:opacity-90"
                  style={{ background: ARC_GRADIENT }}
                >
                  Start another application
                  <ArrowRight size={15} />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </main>
  )
}

export default CreatePage
