
import { useState } from 'react'
import { Search, Users, UserRound } from 'lucide-react'
import { useAdmin } from '../../context/AdminContext'
import type { UserStatus } from '../../types/admin'

export default function AdminUsersPage() {
  const { data, updateUser } = useAdmin()
  const [search, setSearch] = useState('')

  const users = data.users.filter((user) =>
    `${user.name} ${user.username} ${user.email}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  )

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-[#8995A1]">Community management</p>
        <h2 className="mt-1 text-2xl font-extrabold text-[#17212B]">
          Users
        </h2>
        <p className="mt-2 text-sm text-[#8995A1]">
          View user accounts and manage their platform status.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: 'Total users', value: data.users.length },
          {
            label: 'Active users',
            value: data.users.filter((item) => item.status === 'Active').length,
          },
          {
            label: 'Suspended users',
            value: data.users.filter((item) => item.status === 'Suspended').length,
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

      <div className="relative">
        <Search
          size={17}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A0AAB4]"
        />
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search users by name, username or email..."
          className="w-full rounded-xl border border-[#E5E9ED] bg-white py-3 pl-10 pr-4 text-sm text-[#25313D] outline-none transition focus:border-[#052449] focus:ring-2 focus:ring-[#052449]/10"
        />
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#E9EDF0] bg-white">
        <div className="border-b border-[#EEF0F3] px-5 py-4">
          <h3 className="font-bold text-[#17212B]">User accounts</h3>
        </div>

        {users.length ? (
          <div className="divide-y divide-[#EEF0F3]">
            {users.map((user) => (
              <div
                key={user.id}
                className="flex flex-col justify-between gap-4 px-5 py-5 sm:flex-row sm:items-center"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F5F3ED] text-[#052449]">
                    <UserRound size={18} />
                  </div>

                  <div className="min-w-0">
                    <p className="font-bold text-[#25313D]">
                      {user.name}
                    </p>
                    <p className="mt-1 break-all text-xs text-[#8995A1]">
                      @{user.username} · {user.email}
                    </p>
                    <p className="mt-1 text-[11px] text-[#A0AAB4]">
                      {user.forecasts} forecasts ·{' '}
                      {user.reputation.toLocaleString()} reputation
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <span
                    className={`rounded-full px-3 py-1.5 text-[10px] font-bold ${
                      user.status === 'Active'
                        ? 'bg-[#E9F7F2] text-[#008B68]'
                        : 'bg-[#FFF0F0] text-[#D94B4B]'
                    }`}
                  >
                    {user.status}
                  </span>

                  <select
                    value={user.status}
                    onChange={(event) =>
                      updateUser(user.id, {
                        status: event.target.value as UserStatus,
                      })
                    }
                    className="rounded-lg border border-[#E8ECF0] bg-white px-3 py-2 text-xs font-semibold text-[#25313D] outline-none transition focus:border-[#052449] focus:ring-2 focus:ring-[#052449]/10"
                    aria-label={`Change ${user.name} status`}
                  >
                    <option value="Active">Active</option>
                    <option value="Suspended">Suspended</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="px-5 py-16 text-center">
            <Users size={28} className="mx-auto text-[#B5BEC7]" />
            <p className="mt-3 text-sm font-semibold text-[#526171]">
              No users yet
            </p>
            <p className="mt-1 text-xs text-[#98A2AE]">
              {search
                ? 'No users match your search. Try a different name, username or email.'
                : 'Registered users will appear here once connected to your backend.'}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
