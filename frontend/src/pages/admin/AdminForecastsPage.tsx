
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Search, Trash2, Filter, ArrowUpRight } from 'lucide-react'
import { useAdmin } from '../../context/AdminContext'
import type { ForecastStatus } from '../../types/admin'

const statuses: ForecastStatus[] = [
  'Active',
  'Pending',
  'Resolved',
  'Archived',
]

export default function AdminForecastsPage() {
  const { data, updateForecast, deleteForecast } = useAdmin()
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All')

  const filtered = useMemo(() => {
    return data.forecasts.filter((item) => {
      const matchesSearch =
        item.question.toLowerCase().includes(search.toLowerCase()) ||
        item.category.toLowerCase().includes(search.toLowerCase()) ||
        item.creator.toLowerCase().includes(search.toLowerCase())

      return matchesSearch && (status === 'All' || item.status === status)
    })
  }, [data.forecasts, search, status])

  function handleDelete(id: string) {
    if (window.confirm('Are you sure you want to delete this forecast?')) {
      deleteForecast(id)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm text-[#8995A1]">Forecast management</p>
          <h2 className="mt-1 text-2xl font-extrabold text-[#17212B]">
            All forecasts
          </h2>
          <p className="mt-2 text-sm text-[#8995A1]">
            Review and manage every forecast on the platform.
          </p>
        </div>

        <Link
          to="/admin/forecasts/create"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#052449] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#073665]"
        >
          <Plus size={17} />
          Create forecast
        </Link>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-[#E9EDF0] bg-white p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A0AAB4]"
          />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search forecasts, categories or creators..."
            className="w-full rounded-xl border border-[#E8ECF0] py-3 pl-10 pr-4 text-sm outline-none transition-colors focus:border-[#052449] focus:ring-2 focus:ring-[#052449]/10"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter size={16} className="text-[#8995A1]" />
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            className="rounded-xl border border-[#E8ECF0] bg-white px-3 py-3 text-sm outline-none transition-colors focus:border-[#052449] focus:ring-2 focus:ring-[#052449]/10"
          >
            <option value="All">All statuses</option>
            {statuses.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#E9EDF0] bg-white">
        <div className="flex items-center justify-between border-b border-[#EEF0F3] px-5 py-4">
          <h3 className="font-bold text-[#17212B]">Forecast records</h3>
          <span className="text-xs text-[#8995A1]">
            {filtered.length} results
          </span>
        </div>

        {filtered.length ? (
          <div className="divide-y divide-[#EEF0F3]">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-4 px-5 py-5 lg:flex-row lg:items-center lg:justify-between"
              >
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-[#25313D]">
                    {item.question}
                  </p>

                  <p className="mt-1 text-xs text-[#8995A1]">
                    {item.category} · Created by {item.creator} ·{' '}
                    {item.participants.toLocaleString()} participants
                  </p>

                  <div className="mt-3 flex max-w-xs gap-3 text-[11px] font-bold">
                    <span className="text-[#00A87D]">
                      YES {item.yesPercentage}%
                    </span>
                    <span className="text-[#EF4444]">
                      NO {item.noPercentage}%
                    </span>
                  </div>

                  <div className="mt-2 flex h-1.5 max-w-xs overflow-hidden rounded-full bg-[#FCE9E9]">
                    <div
                      className="bg-[#00A87D]"
                      style={{ width: `${item.yesPercentage}%` }}
                    />
                    <div
                      className="bg-[#EF4444]"
                      style={{ width: `${item.noPercentage}%` }}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    aria-label={`Status for ${item.question}`}
                    value={item.status}
                    onChange={(event) =>
                      updateForecast(item.id, {
                        status: event.target.value as ForecastStatus,
                      })
                    }
                    className="rounded-lg border border-[#E8ECF0] bg-white px-3 py-2 text-xs font-semibold outline-none transition-colors focus:border-[#052449] focus:ring-2 focus:ring-[#052449]/10"
                  >
                    {statuses.map((value) => (
                      <option key={value} value={value}>
                        {value}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    className="rounded-lg border border-[#F5DCDC] p-2.5 text-[#D94B4B] transition-colors hover:bg-[#FFF4F4]"
                    aria-label="Delete forecast"
                  >
                    <Trash2 size={16} />
                  </button>

                  <Link
                    to="/admin/forecasts/create"
                    className="rounded-lg border border-[#E8ECF0] p-2.5 text-[#052449] transition-colors hover:bg-[#F5F3ED]"
                    aria-label="Create another forecast"
                  >
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="px-5 py-16 text-center">
            <p className="font-semibold text-[#526171]">
              No forecasts found
            </p>
            <p className="mt-1 text-xs text-[#98A2AE]">
              Try a different search or create a forecast.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
