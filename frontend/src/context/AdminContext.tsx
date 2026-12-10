
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react'
import type { ReactNode } from 'react'

import { adminStore } from '../lib/adminStore'
import type {
  AdminData,
  AdminForecast,
  AdminPost,
  AdminCreator,
  AdminUser,
  CreatorApplication,
} from '../types/admin'

interface AdminContextValue {
  data: AdminData
  addForecast: (forecast: Omit<AdminForecast, 'id' | 'createdAt'>) => void
  updateForecast: (id: string, updates: Partial<AdminForecast>) => void
  deleteForecast: (id: string) => void
  addPost: (post: Omit<AdminPost, 'id' | 'createdAt'>) => void
  updatePost: (id: string, updates: Partial<AdminPost>) => void
  deletePost: (id: string) => void
  updateCreator: (id: string, updates: Partial<AdminCreator>) => void
  updateApplication: (id: string, status: CreatorApplication['status']) => void
  updateUser: (id: string, updates: Partial<AdminUser>) => void
}

const AdminContext = createContext<AdminContextValue | undefined>(undefined)

function loadAdminData(): AdminData {
  return {
    forecasts: adminStore.getForecasts(),
    posts: adminStore.getPosts(),
    creators: adminStore.getCreators(),
    applications: adminStore.getApplications(),
    users: adminStore.getUsers(),
  }
}

export function AdminProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AdminData>(loadAdminData)

  useEffect(() => {
    const refresh = () => setData(loadAdminData())
    window.addEventListener('storage', refresh)
    return () => window.removeEventListener('storage', refresh)
  }, [])

  const addForecast = useCallback(
    (forecast: Omit<AdminForecast, 'id' | 'createdAt'>) => {
      adminStore.createForecast(forecast)
      setData(loadAdminData())
    },
    [],
  )

  const updateForecast = useCallback(
    (id: string, updates: Partial<AdminForecast>) => {
      adminStore.updateForecast(id, updates)
      setData(loadAdminData())
    },
    [],
  )

  const deleteForecast = useCallback((id: string) => {
    adminStore.deleteForecast(id)
    setData(loadAdminData())
  }, [])

  const addPost = useCallback(
    (post: Omit<AdminPost, 'id' | 'createdAt'>) => {
      adminStore.createPost(post)
      setData(loadAdminData())
    },
    [],
  )

  const updatePost = useCallback(
    (id: string, updates: Partial<AdminPost>) => {
      adminStore.updatePost(id, updates)
      setData(loadAdminData())
    },
    [],
  )

  const deletePost = useCallback((id: string) => {
    adminStore.deletePost(id)
    setData(loadAdminData())
  }, [])

  const updateCreator = useCallback(
    (id: string, updates: Partial<AdminCreator>) => {
      adminStore.updateCreator(id, updates)
      setData(loadAdminData())
    },
    [],
  )

  const updateApplication = useCallback(
    (id: string, status: CreatorApplication['status']) => {
      adminStore.updateApplication(id, status)

      if (status === 'Approved') {
        const application = adminStore
          .getApplications()
          .find((item) => item.id === id)

        if (application && !adminStore.getCreators().some((item) => item.id === id)) {
          const creator: AdminCreator = {
            id: application.id,
            name: application.name,
            username: application.username,
            email: application.email,
            forecasts: 0,
            reputation: 0,
            status: 'Active',
            joinedAt: new Date().toISOString(),
          }

          adminStore.saveCreators([creator, ...adminStore.getCreators()])
        }
      }

      setData(loadAdminData())
    },
    [],
  )

  const updateUser = useCallback(
    (id: string, updates: Partial<AdminUser>) => {
      adminStore.updateUser(id, updates)
      setData(loadAdminData())
    },
    [],
  )

  return (
    <AdminContext.Provider
      value={{
        data,
        addForecast,
        updateForecast,
        deleteForecast,
        addPost,
        updatePost,
        deletePost,
        updateCreator,
        updateApplication,
        updateUser,
      }}
    >
      {children}
    </AdminContext.Provider>
  )
}

export function useAdmin() {
  const context = useContext(AdminContext)

  if (!context) {
    throw new Error('useAdmin must be used inside AdminProvider')
  }

  return context
}
