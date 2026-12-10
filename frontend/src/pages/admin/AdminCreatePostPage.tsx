
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Save } from 'lucide-react'
import { useAdmin } from '../../context/AdminContext'
import type { PostStatus, PostType } from '../../types/admin'

export default function AdminCreatePostPage() {
  const navigate = useNavigate()
  const { addPost } = useAdmin()

  const [title, setTitle] = useState('')
  const [excerpt, setExcerpt] = useState('')
  const [type, setType] = useState<PostType>('Announcement')
  const [status, setStatus] = useState<PostStatus>('Draft')
  const [author, setAuthor] = useState('PredictAM Team')

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!title.trim() || !excerpt.trim()) return

    addPost({
      title: title.trim(),
      excerpt: excerpt.trim(),
      type,
      status,
      author: author.trim() || 'PredictAM Team',
      publishedAt: status === 'Published' ? new Date().toISOString() : '',
    })

    navigate('/admin/posts')
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link
        to="/admin/posts"
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#71808D] transition-colors hover:text-[#052449]"
      >
        <ArrowLeft size={16} />
        Back to posts
      </Link>

      <div>
        <p className="text-sm text-[#8995A1]">Content management</p>
        <h2 className="mt-1 text-2xl font-extrabold text-[#17212B]">
          Create a post
        </h2>
        <p className="mt-2 text-sm text-[#8995A1]">
          Prepare an announcement or editorial for your community.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-2xl border border-[#E9EDF0] bg-white p-5 sm:p-7"
      >
        <div>
          <label className="mb-2 block text-xs font-bold text-[#526171]">
            Post title
          </label>
          <input
            required
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Enter a clear title"
            className="w-full rounded-xl border border-[#E5E9ED] px-4 py-3 text-sm outline-none transition-colors focus:border-[#052449] focus:ring-2 focus:ring-[#052449]/10"
          />
        </div>

        <div>
          <label className="mb-2 block text-xs font-bold text-[#526171]">
            Summary / excerpt
          </label>
          <textarea
            required
            rows={6}
            value={excerpt}
            onChange={(event) => setExcerpt(event.target.value)}
            placeholder="Write the post content or a short summary..."
            className="w-full resize-y rounded-xl border border-[#E5E9ED] px-4 py-3 text-sm leading-6 outline-none transition-colors focus:border-[#052449] focus:ring-2 focus:ring-[#052449]/10"
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-xs font-bold text-[#526171]">
              Post type
            </label>
            <select
              value={type}
              onChange={(event) => setType(event.target.value as PostType)}
              className="w-full rounded-xl border border-[#E5E9ED] bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-[#052449] focus:ring-2 focus:ring-[#052449]/10"
            >
              <option value="Announcement">Announcement</option>
              <option value="Editorial">Editorial</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-xs font-bold text-[#526171]">
              Publishing status
            </label>
            <select
              value={status}
              onChange={(event) => setStatus(event.target.value as PostStatus)}
              className="w-full rounded-xl border border-[#E5E9ED] bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-[#052449] focus:ring-2 focus:ring-[#052449]/10"
            >
              <option value="Draft">Draft</option>
              <option value="Published">Published</option>
              <option value="Scheduled">Scheduled</option>
            </select>
          </div>
        </div>

        <div>
          <label className="mb-2 block text-xs font-bold text-[#526171]">
            Author
          </label>
          <input
            value={author}
            onChange={(event) => setAuthor(event.target.value)}
            placeholder="Enter author name"
            className="w-full rounded-xl border border-[#E5E9ED] px-4 py-3 text-sm outline-none transition-colors focus:border-[#052449] focus:ring-2 focus:ring-[#052449]/10"
          />
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-[#EEF0F3] pt-5 sm:flex-row sm:justify-end">
          <Link
            to="/admin/posts"
            className="rounded-xl border border-[#E5E9ED] px-5 py-3 text-center text-sm font-bold text-[#687482] transition-colors hover:bg-[#F5F3ED]"
          >
            Cancel
          </Link>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#052449] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#073665]"
          >
            <Save size={16} />
            Save post
          </button>
        </div>
      </form>
    </div>
  )
}
