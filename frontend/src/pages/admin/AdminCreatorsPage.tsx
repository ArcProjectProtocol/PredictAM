
import { useState } from 'react'
import { Search, Users, ShieldCheck } from 'lucide-react'
import { useAdmin } from '../../context/AdminContext'
import type { CreatorStatus } from '../../types/admin'

export default function AdminCreatorsPage() {
  const { data, updateCreator } = useAdmin()
  const [search, setSearch] = useState('')

  const creators = data.creators.filter((creator) =>
    `${creator.name} ${creator.username} ${creator.email}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  )

  const stats = [
    {
      label: 'Total creators',
      value: data.creators.length,
    },
    {
      label: 'Active creators',
      value: data.creators.filter((item) => item.status === 'Active').length,
    },
    {
      label: 'Suspended',
      value: data.creators.filter((item) => item.status === 'Suspended').length,
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-[#8995A1]">Community management</p>
        <h2 className="mt-1 text-2xl font-extrabold text-[#17212B]">
          Creators
        </h2>
        <p className="mt-2 text-sm text-[#8995A1]">
          Manage approved creators and their platform access.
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

      <div className="relative">
        <Search
          size={17}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A0AAB4]"
        />
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search creators..."
          className="w-full rounded-xl border border-[#E5E9ED] bg-white py-3 pl-10 pr-4 text-sm outline-none transition-colors focus:border-[#052449] focus:ring-2 focus:ring-[#052449]/10"
        />
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#E9EDF0] bg-white">
        <div className="border-b border-[#EEF0F3] px-5 py-4">
          <h3 className="font-bold text-[#17212B]">Creator accounts</h3>
        </div>

        {creators.length ? (
          <div className="divide-y divide-[#EEF0F3]">
            {creators.map((creator) => (
              <div
                key={creator.id}
                className="flex flex-col justify-between gap-4 px-5 py-5 sm:flex-row sm:items-center"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#052449]/10 text-sm font-extrabold text-[#052449]">
                    {creator.name.slice(0, 1).toUpperCase()}
                  </div>

                  <div className="min-w-0">
                    <p className="font-bold text-[#25313D]">
                      {creator.name}
                    </p>
                    <p className="mt-1 text-xs text-[#8995A1]">
                      @{creator.username} · {creator.email}
                    </p>
                    <p className="mt-1 text-[11px] text-[#A0AAB4]">
                      {creator.forecasts} forecasts ·{' '}
                      {creator.reputation.toLocaleString()} reputation
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full px-3 py-1.5 text-[10px] font-bold ${
                      creator.status === 'Active'
                        ? 'bg-[#E9F7F2] text-[#008B68]'
                        : creator.status === 'Suspended'
                          ? 'bg-[#FFF0F0] text-[#D94B4B]'
                          : 'bg-[#FFF7E8] text-[#A46B13]'
                    }`}
                  >
                    {creator.status}
                  </span>

                  <select
                    value={creator.status}
                    onChange={(event) =>
                      updateCreator(creator.id, {
                        status: event.target.value as CreatorStatus,
                      })
                    }
                    className="rounded-lg border border-[#E8ECF0] bg-white px-3 py-2 text-xs font-semibold outline-none transition-colors focus:border-[#052449] focus:ring-2 focus:ring-[#052449]/10"
                    aria-label={`Change ${creator.name} status`}
                  >
                    <option value="Active">Active</option>
                    <option value="Suspended">Suspended</option>
                    <option value="Pending">Pending</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="px-5 py-16 text-center">
            <Users size={28} className="mx-auto text-[#B5BEC7]" />
            <p className="mt-3 text-sm font-semibold text-[#526171]">
              No creators yet
            </p>
            <p className="mt-1 text-xs text-[#98A2AE]">
              Approved creator applications will appear here.
            </p>
          </div>
        )}
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-[#E5EBF0] bg-white p-4">
        <ShieldCheck
          size={18}
          className="mt-0.5 shrink-0 text-[#052449]"
        />
        <p className="text-xs leading-5 text-[#7D8995]">
          Suspending a creator here only changes the local admin display.
          Enforcing account restrictions requires backend authorization.
        </p>
      </div>
    </div>
  )
}
