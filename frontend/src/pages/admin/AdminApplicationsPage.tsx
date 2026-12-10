
import { useState } from 'react'
import { Check, X, ClipboardCheck, Search } from 'lucide-react'
import { useAdmin } from '../../context/AdminContext'
import type { ApplicationStatus } from '../../types/admin'

export default function AdminApplicationsPage() {
  const { data, updateApplication } = useAdmin()
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')

  const applications = data.applications.filter((application) => {
    const matchesSearch = `${application.name} ${application.username} ${application.email}`
      .toLowerCase()
      .includes(search.toLowerCase())

    return matchesSearch && (filter === 'All' || application.status === filter)
  })

  function changeStatus(id: string, status: ApplicationStatus) {
    updateApplication(id, status)
  }

  const stats = [
    {
      label: 'Total applications',
      value: data.applications.length,
    },
    {
      label: 'Pending review',
      value: data.applications.filter((item) => item.status === 'Pending').length,
    },
    {
      label: 'Approved',
      value: data.applications.filter((item) => item.status === 'Approved').length,
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-[#8995A1]">Creator programme</p>
        <h2 className="mt-1 text-2xl font-extrabold text-[#17212B]">
          Creator applications
        </h2>
        <p className="mt-2 text-sm text-[#8995A1]">
          Review applications and decide who can become a PredictAM creator.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((item) => (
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

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A0AAB4]"
          />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search applicants..."
            className="w-full rounded-xl border border-[#E5E9ED] bg-white py-3 pl-10 pr-4 text-sm outline-none transition-colors focus:border-[#052449] focus:ring-2 focus:ring-[#052449]/10"
          />
        </div>

        <select
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
          className="rounded-xl border border-[#E5E9ED] bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-[#052449] focus:ring-2 focus:ring-[#052449]/10"
        >
          <option value="All">All applications</option>
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      <div className="space-y-4">
        {applications.length ? (
          applications.map((application) => (
            <article
              key={application.id}
              className="rounded-2xl border border-[#E9EDF0] bg-white p-5 sm:p-6"
            >
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <h3 className="font-bold text-[#25313D]">
                    {application.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#8995A1]">
                    @{application.username} · {application.email}
                  </p>
                </div>

                <span
                  className={`w-fit rounded-full px-3 py-1.5 text-[10px] font-bold ${
                    application.status === 'Approved'
                      ? 'bg-[#E9F7F2] text-[#008B68]'
                      : application.status === 'Rejected'
                        ? 'bg-[#FFF0F0] text-[#D94B4B]'
                        : 'bg-[#FFF7E8] text-[#A46B13]'
                  }`}
                >
                  {application.status}
                </span>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#A0AAB4]">
                    Experience
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#526171]">
                    {application.experience || 'Not provided'}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#A0AAB4]">
                    Why they want to create
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#526171]">
                    {application.reason || 'Not provided'}
                  </p>
                </div>
              </div>

              {application.status === 'Pending' && (
                <div className="mt-5 flex flex-wrap gap-2 border-t border-[#EEF0F3] pt-4">
                  <button
                    type="button"
                    onClick={() => changeStatus(application.id, 'Approved')}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#052449] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#073665]"
                  >
                    <Check size={15} />
                    Approve application
                  </button>

                  <button
                    type="button"
                    onClick={() => changeStatus(application.id, 'Rejected')}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#F1DADA] px-4 py-2.5 text-xs font-bold text-[#D94B4B] transition-colors hover:bg-[#FFF5F5]"
                  >
                    <X size={15} />
                    Reject
                  </button>
                </div>
              )}
            </article>
          ))
        ) : (
          <div className="rounded-2xl border border-[#E9EDF0] bg-white px-5 py-16 text-center">
            <ClipboardCheck
              size={28}
              className="mx-auto text-[#B5BEC7]"
            />
            <p className="mt-3 text-sm font-semibold text-[#526171]">
              No applications found
            </p>
            <p className="mt-1 text-xs text-[#98A2AE]">
              New creator applications will appear here.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
