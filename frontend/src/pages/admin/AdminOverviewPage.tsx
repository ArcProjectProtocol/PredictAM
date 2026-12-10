
import { Link } from 'react-router-dom'
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  Clock3,
  FileText,
  Plus,
  ShieldCheck,
  Users,
  UserCheck,
} from 'lucide-react'
import { useAdmin } from '../../context/AdminContext'

export default function AdminOverviewPage() {
  const { data } = useAdmin()

  const stats = [
    {
      label: 'Total forecasts',
      value: data.forecasts.length,
      detail: `${data.forecasts.filter((item) => item.status === 'Active').length} currently active`,
      icon: BarChart3,
    },
    {
      label: 'Registered users',
      value: data.users.length,
      detail: `${data.users.filter((item) => item.status === 'Active').length} active accounts`,
      icon: Users,
    },
    {
      label: 'Creators',
      value: data.creators.length,
      detail: 'Approved creator accounts',
      icon: UserCheck,
    },
    {
      label: 'Pending applications',
      value: data.applications.filter((item) => item.status === 'Pending').length,
      detail: 'Awaiting review',
      icon: Clock3,
    },
  ]

  return (
    <div className="space-y-7">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-[#8A95A1]">
            Workspace overview
          </p>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#17212B] sm:text-3xl">
            Welcome to the admin panel
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-[#7D8995]">
            Manage forecasts, publishing, creators and the PredictAM community
            from one place.
          </p>
        </div>

        <Link
          to="/admin/forecasts/create"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#052449] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#073665]"
        >
          <Plus size={17} />
          Create forecast
        </Link>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon

          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#E9EDF0] bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-semibold text-[#7D8995]">
                  {stat.label}
                </span>
                <span className="rounded-xl bg-[#052449]/[0.07] p-2.5 text-[#052449]">
                  <Icon size={18} />
                </span>
              </div>

              <p className="mt-5 text-3xl font-extrabold tracking-tight text-[#17212B]">
                {stat.value.toLocaleString()}
              </p>
              <p className="mt-1 text-[11px] text-[#9AA4AF]">
                {stat.detail}
              </p>
            </div>
          )
        })}
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.5fr_1fr]">
        <div className="overflow-hidden rounded-2xl border border-[#E9EDF0] bg-white">
          <div className="flex items-center justify-between border-b border-[#EEF0F3] px-5 py-4">
            <div>
              <h3 className="font-bold text-[#17212B]">Recent forecasts</h3>
              <p className="mt-1 text-xs text-[#98A2AE]">
                The latest forecasts added to PredictAM
              </p>
            </div>

            <Link
              to="/admin/forecasts"
              className="flex items-center gap-1 text-xs font-bold text-[#052449] transition-colors hover:text-[#073665]"
            >
              View all <ArrowRight size={14} />
            </Link>
          </div>

          {data.forecasts.length ? (
            <div className="divide-y divide-[#F0F2F4]">
              {data.forecasts.slice(0, 5).map((forecast) => (
                <div
                  key={forecast.id}
                  className="flex items-center justify-between gap-4 px-5 py-4"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#25313D]">
                      {forecast.question}
                    </p>
                    <p className="mt-1 text-[11px] text-[#98A2AE]">
                      {forecast.category} ·{' '}
                      {forecast.participants.toLocaleString()} participants
                    </p>
                  </div>

                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold ${
                      forecast.status === 'Active'
                        ? 'bg-[#E9F7F2] text-[#008B68]'
                        : 'bg-[#F1F3F5] text-[#687482]'
                    }`}
                  >
                    {forecast.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="px-5 py-12 text-center">
              <BarChart3
                className="mx-auto text-[#B5BEC7]"
                size={28}
              />
              <p className="mt-3 text-sm font-semibold text-[#526171]">
                No forecasts yet
              </p>
              <p className="mt-1 text-xs text-[#98A2AE]">
                Create your first forecast to get started.
              </p>
            </div>
          )}
        </div>

        <div className="space-y-5">
          <div className="rounded-2xl border border-[#E9EDF0] bg-white p-5">
            <h3 className="font-bold text-[#17212B]">Quick actions</h3>

            <div className="mt-4 space-y-2">
              {[
                {
                  label: 'Create a forecast',
                  path: '/admin/forecasts/create',
                  icon: Plus,
                },
                {
                  label: 'Write a post',
                  path: '/admin/posts/create',
                  icon: FileText,
                },
                {
                  label: 'Review applications',
                  path: '/admin/applications',
                  icon: ShieldCheck,
                },
                {
                  label: 'Manage users',
                  path: '/admin/users',
                  icon: Users,
                },
              ].map((action) => {
                const Icon = action.icon

                return (
                  <Link
                    key={action.path}
                    to={action.path}
                    className="flex items-center justify-between rounded-xl border border-[#EEF0F3] px-4 py-3 text-sm font-semibold text-[#526171] transition-colors hover:border-[#052449]/20 hover:bg-[#052449]/[0.04] hover:text-[#052449]"
                  >
                    <span className="flex items-center gap-3">
                      <Icon size={17} className="text-[#052449]" />
                      {action.label}
                    </span>
                    <ArrowUpRight size={15} />
                  </Link>
                )
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-[#DCE3EA] bg-[#F5F3ED] p-5">
            <div className="flex items-center gap-2 text-[#052449]">
              <CheckCircle2 size={18} />
              <h3 className="text-sm font-bold">Admin workspace ready</h3>
            </div>
            <p className="mt-2 text-xs leading-5 text-[#668090]">
              This is a frontend demonstration. Data is stored in this browser
              and is not yet connected to a secure admin backend.
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-[#E9EDF0] bg-white p-5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-[#17212B]">Recent posts</h3>
            <p className="mt-1 text-xs text-[#98A2AE]">
              Your latest announcements and editorials
            </p>
          </div>

          <Link
            to="/admin/posts"
            className="text-xs font-bold text-[#052449] transition-colors hover:text-[#073665]"
          >
            Manage posts
          </Link>
        </div>

        {data.posts.length ? (
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {data.posts.slice(0, 4).map((post) => (
              <div
                key={post.id}
                className="rounded-xl border border-[#EEF0F3] p-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#052449]">
                    {post.type}
                  </span>
                  <span className="text-[10px] text-[#98A2AE]">
                    {post.status}
                  </span>
                </div>

                <p className="mt-2 text-sm font-bold text-[#25313D]">
                  {post.title}
                </p>
                <p className="mt-1 line-clamp-2 text-xs leading-5 text-[#87929E]">
                  {post.excerpt}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-8 text-center text-sm text-[#98A2AE]">
            <Activity size={22} className="mx-auto mb-2" />
            No posts have been created yet.
          </div>
        )}
      </section>
    </div>
  )
}
