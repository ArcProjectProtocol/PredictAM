
import { Link } from 'react-router-dom'
import { Plus, Trash2, FileText } from 'lucide-react'
import { useAdmin } from '../../context/AdminContext'
import type { PostStatus } from '../../types/admin'

export default function AdminPostsPage() {
  const { data, updatePost, deletePost } = useAdmin()

  function handleDelete(id: string) {
    if (window.confirm('Delete this post?')) {
      deletePost(id)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm text-[#8995A1]">Content management</p>
          <h2 className="mt-1 text-2xl font-extrabold text-[#17212B]">
            Posts
          </h2>
          <p className="mt-2 text-sm text-[#8995A1]">
            Manage platform announcements and editorials.
          </p>
        </div>

        <Link
          to="/admin/posts/create"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#052449] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#073665]"
        >
          <Plus size={17} />
          Create post
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: 'All posts', value: data.posts.length },
          {
            label: 'Published',
            value: data.posts.filter((post) => post.status === 'Published').length,
          },
          {
            label: 'Drafts',
            value: data.posts.filter((post) => post.status === 'Draft').length,
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-[#E9EDF0] bg-white p-5"
          >
            <p className="text-xs font-semibold text-[#8995A1]">
              {item.label}
            </p>
            <p className="mt-3 text-3xl font-extrabold text-[#17212B]">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#E9EDF0] bg-white">
        <div className="border-b border-[#EEF0F3] px-5 py-4">
          <h3 className="font-bold text-[#17212B]">All content</h3>
        </div>

        {data.posts.length ? (
          <div className="divide-y divide-[#EEF0F3]">
            {data.posts.map((post) => (
              <article
                key={post.id}
                className="flex flex-col justify-between gap-4 px-5 py-5 sm:flex-row sm:items-center"
              >
                <div className="flex min-w-0 gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F5F3ED] text-[#052449]">
                    <FileText size={19} />
                  </div>

                  <div className="min-w-0">
                    <h4 className="font-bold text-[#25313D]">
                      {post.title}
                    </h4>

                    <p className="mt-1 line-clamp-2 text-xs leading-5 text-[#8995A1]">
                      {post.excerpt}
                    </p>

                    <p className="mt-2 text-[10px] font-semibold text-[#A0AAB4]">
                      {post.type} · By {post.author}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <select
                    value={post.status}
                    onChange={(event) =>
                      updatePost(post.id, {
                        status: event.target.value as PostStatus,
                      })
                    }
                    className="rounded-lg border border-[#E8ECF0] bg-white px-3 py-2 text-xs font-semibold text-[#25313D] outline-none transition focus:border-[#052449] focus:ring-2 focus:ring-[#052449]/10"
                    aria-label={`Status for ${post.title}`}
                  >
                    <option value="Draft">Draft</option>
                    <option value="Published">Published</option>
                    <option value="Scheduled">Scheduled</option>
                  </select>

                  <button
                    type="button"
                    onClick={() => handleDelete(post.id)}
                    aria-label="Delete post"
                    className="rounded-lg border border-[#F5DCDC] p-2.5 text-[#D94B4B] transition-colors hover:bg-[#FFF4F4]"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="px-5 py-16 text-center">
            <FileText size={28} className="mx-auto text-[#B5BEC7]" />
            <p className="mt-3 text-sm font-semibold text-[#526171]">
              No posts yet
            </p>
            <p className="mt-1 text-xs text-[#98A2AE]">
              Create an announcement or editorial to get started.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
