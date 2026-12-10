
import { useRef, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  ImagePlus,
  Save,
  UploadCloud,
  X,
} from 'lucide-react'
import { useAdmin } from '../../context/AdminContext'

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

export default function AdminCreateForecastPage() {
  const navigate = useNavigate()
  const { addForecast } = useAdmin()
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [question, setQuestion] = useState('')
  const [category, setCategory] = useState('AI & Technology')
  const [creator, setCreator] = useState('PredictAM')
  const [deadline, setDeadline] = useState('')
  const [status, setStatus] = useState<'Active' | 'Pending'>('Active')

  const [coverImage, setCoverImage] = useState('')
  const [imageName, setImageName] = useState('')
  const [imageError, setImageError] = useState('')

  const [isSubmitting, setIsSubmitting] = useState(false)

  function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]

    if (!file) return

    setImageError('')

    if (!file.type.startsWith('image/')) {
      setImageError('Please select a valid image file.')
      event.target.value = ''
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setImageError('Image size must not exceed 5MB.')
      event.target.value = ''
      return
    }

    const reader = new FileReader()

    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCoverImage(reader.result)
        setImageName(file.name)
      }
    }

    reader.onerror = () => {
      setImageError('Unable to read this image. Please try another one.')
    }

    reader.readAsDataURL(file)
  }

  function removeImage() {
    setCoverImage('')
    setImageName('')
    setImageError('')

    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!question.trim() || !deadline || isSubmitting) return

    const selectedDeadline = new Date(deadline)

    if (Number.isNaN(selectedDeadline.getTime())) {
      return
    }

    if (selectedDeadline.getTime() <= Date.now()) {
      setImageError('Please select a future forecast deadline.')
      return
    }

    setIsSubmitting(true)

    try {
      addForecast({
        question: question.trim(),
        category,
        creator: creator.trim() || 'PredictAM',
        yesPercentage: 50,
        noPercentage: 50,
        participants: 0,
        status,
        deadline: selectedDeadline.toISOString(),
        image: coverImage,
      })

      navigate('/admin/forecasts')
    } catch (error) {
      console.error('Failed to create forecast:', error)
      setIsSubmitting(false)
      setImageError('Unable to save the forecast. Please try again.')
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">

      {/* Back navigation */}
      <Link
        to="/admin/forecasts"
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#71808D] transition-colors hover:text-[#052449]"
      >
        <ArrowLeft size={16} />
        Back to forecasts
      </Link>

      {/* Page heading */}
      <div>
        <p className="text-sm font-medium text-[#8995A1]">
          Forecast management
        </p>

        <h2 className="mt-1 text-2xl font-extrabold text-[#17212B]">
          Create a forecast
        </h2>

        <p className="mt-2 text-sm text-[#8995A1]">
          Add a new question to the PredictAM discovery feed.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-2xl border border-[#E5E2D9] bg-white p-5 sm:p-7"
      >

        {/* Cover image */}
        <div>
          <div className="mb-3">
            <label className="block text-sm font-bold text-[#263442]">
              Forecast cover image
            </label>

            <p className="mt-1 text-xs text-[#8995A1]">
              Upload an image to represent this forecast. Recommended: landscape image.
            </p>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
          />

          {coverImage ? (
            <div className="relative overflow-hidden rounded-2xl border border-[#E5E2D9]">
              <img
                src={coverImage}
                alt="Forecast cover preview"
                className="h-56 w-full object-cover sm:h-72"
              />

              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-black/55 p-3">
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-white">
                    {imageName}
                  </p>
                  <p className="text-[11px] text-white/75">
                    Image preview
                  </p>
                </div>

                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="rounded-lg bg-white px-3 py-2 text-xs font-bold text-[#052449] transition hover:bg-[#F5F3ED]"
                  >
                    Replace
                  </button>

                  <button
                    type="button"
                    onClick={removeImage}
                    aria-label="Remove cover image"
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-red-500 transition hover:bg-red-50"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex min-h-52 w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#DCE1E5] bg-[#FAFAF8] px-5 py-8 text-center transition hover:border-[#052449] hover:bg-[#F5F3ED]"
            >
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#052449]/[0.07] text-[#052449]">
                <ImagePlus size={23} />
              </div>

              <span className="text-sm font-bold text-[#263442]">
                Upload cover image
              </span>

              <span className="mt-1 text-xs text-[#8995A1]">
                Click to browse your computer
              </span>

              <span className="mt-3 inline-flex items-center gap-2 rounded-lg bg-[#052449] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#073665]">
                <UploadCloud size={15} />
                Choose image
              </span>

              <span className="mt-3 text-[11px] text-[#A0A8B0]">
                JPG, PNG, WEBP · Maximum 5MB
              </span>
            </button>
          )}

          {imageError && (
            <p className="mt-2 text-xs font-medium text-red-500">
              {imageError}
            </p>
          )}
        </div>

        {/* Forecast question */}
        <div>
          <label className="mb-2 block text-sm font-bold text-[#263442]">
            Forecast question
          </label>

          <textarea
            required
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            rows={3}
            placeholder="e.g. Will AI agents become mainstream by 2027?"
            className="w-full resize-y rounded-xl border border-[#E5E2D9] bg-white px-4 py-3 text-sm text-[#17212B] outline-none transition placeholder:text-[#A0A8B0] focus:border-[#052449] focus:ring-2 focus:ring-[#052449]/10"
          />
        </div>

        {/* Category and creator */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-bold text-[#263442]">
              Category
            </label>

            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="w-full rounded-xl border border-[#E5E2D9] bg-white px-4 py-3 text-sm text-[#17212B] outline-none transition focus:border-[#052449] focus:ring-2 focus:ring-[#052449]/10"
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-bold text-[#263442]">
              Creator
            </label>

            <input
              value={creator}
              onChange={(event) => setCreator(event.target.value)}
              placeholder="Creator name"
              className="w-full rounded-xl border border-[#E5E2D9] bg-white px-4 py-3 text-sm text-[#17212B] outline-none transition placeholder:text-[#A0A8B0] focus:border-[#052449] focus:ring-2 focus:ring-[#052449]/10"
            />
          </div>
        </div>

        {/* Deadline and status */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-bold text-[#263442]">
              Forecast deadline
            </label>

            <input
              required
              type="datetime-local"
              value={deadline}
              onChange={(event) => setDeadline(event.target.value)}
              min={new Date().toISOString().slice(0, 16)}
              className="w-full rounded-xl border border-[#E5E2D9] bg-white px-4 py-3 text-sm text-[#17212B] outline-none transition focus:border-[#052449] focus:ring-2 focus:ring-[#052449]/10"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-bold text-[#263442]">
              Initial status
            </label>

            <select
              value={status}
              onChange={(event) =>
                setStatus(event.target.value as 'Active' | 'Pending')
              }
              className="w-full rounded-xl border border-[#E5E2D9] bg-white px-4 py-3 text-sm text-[#17212B] outline-none transition focus:border-[#052449] focus:ring-2 focus:ring-[#052449]/10"
            >
              <option value="Active">Active</option>
              <option value="Pending">Pending review</option>
            </select>
          </div>
        </div>

        {/* Initial forecast information */}
        <div className="rounded-xl border border-[#E5E2D9] bg-[#F5F3ED] p-4">
          <div className="mb-2 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#052449]" />
            <p className="text-xs font-bold text-[#263442]">
              Initial forecast settings
            </p>
          </div>

          <p className="text-xs leading-5 text-[#71808D]">
            New forecasts start with a neutral 50% YES / 50% NO display and
            zero participants. Connect your forecasting backend to populate
            live activity and results.
          </p>
        </div>

        {/* Form actions */}
        <div className="flex flex-col-reverse gap-3 border-t border-[#EEF0F3] pt-5 sm:flex-row sm:justify-end">
          <Link
            to="/admin/forecasts"
            className="rounded-xl border border-[#E5E2D9] px-5 py-3 text-center text-sm font-bold text-[#687482] transition hover:bg-[#F5F3ED]"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#052449] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#073665] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Save size={16} />
            {isSubmitting ? 'Saving forecast...' : 'Save forecast'}
          </button>
        </div>
      </form>
    </div>
  )
}
