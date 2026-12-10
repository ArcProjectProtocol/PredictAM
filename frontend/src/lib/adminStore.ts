
import type {
  AdminForecast,
  AdminPost,
  AdminCreator,
  AdminUser,
  CreatorApplication,
} from '../types/admin'

const STORAGE_KEYS = {
  forecasts: 'predictam_admin_forecasts',
  posts: 'predictam_admin_posts',
  creators: 'predictam_admin_creators',
  applications: 'predictam_admin_applications',
  users: 'predictam_admin_users',
}

function readStorage<T>(key: string, fallback: T): T {
  try {
    const stored = localStorage.getItem(key)
    return stored ? (JSON.parse(stored) as T) : fallback
  } catch {
    return fallback
  }
}

function writeStorage<T>(key: string, value: T) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (error) {
    console.error('Could not save admin data:', error)
  }
}

function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

export const adminStore = {
  getForecasts: () =>
    readStorage<AdminForecast[]>(STORAGE_KEYS.forecasts, []),

  saveForecasts(forecasts: AdminForecast[]) {
    writeStorage(STORAGE_KEYS.forecasts, forecasts)
  },

  createForecast(data: Omit<AdminForecast, 'id' | 'createdAt'>) {
    const forecast: AdminForecast = {
      ...data,
      id: createId(),
      createdAt: new Date().toISOString(),
    }

    this.saveForecasts([forecast, ...this.getForecasts()])
    return forecast
  },

  updateForecast(id: string, updates: Partial<AdminForecast>) {
    this.saveForecasts(
      this.getForecasts().map((item) =>
        item.id === id ? { ...item, ...updates } : item,
      ),
    )
  },

  deleteForecast(id: string) {
    this.saveForecasts(this.getForecasts().filter((item) => item.id !== id))
  },

  getPosts: () => readStorage<AdminPost[]>(STORAGE_KEYS.posts, []),

  savePosts(posts: AdminPost[]) {
    writeStorage(STORAGE_KEYS.posts, posts)
  },

  createPost(data: Omit<AdminPost, 'id' | 'createdAt'>) {
    const post: AdminPost = {
      ...data,
      id: createId(),
      createdAt: new Date().toISOString(),
    }

    this.savePosts([post, ...this.getPosts()])
    return post
  },

  updatePost(id: string, updates: Partial<AdminPost>) {
    this.savePosts(
      this.getPosts().map((item) =>
        item.id === id ? { ...item, ...updates } : item,
      ),
    )
  },

  deletePost(id: string) {
    this.savePosts(this.getPosts().filter((item) => item.id !== id))
  },

  getCreators: () =>
    readStorage<AdminCreator[]>(STORAGE_KEYS.creators, []),

  saveCreators(creators: AdminCreator[]) {
    writeStorage(STORAGE_KEYS.creators, creators)
  },

  updateCreator(id: string, updates: Partial<AdminCreator>) {
    this.saveCreators(
      this.getCreators().map((item) =>
        item.id === id ? { ...item, ...updates } : item,
      ),
    )
  },

  getApplications: () =>
    readStorage<CreatorApplication[]>(STORAGE_KEYS.applications, []),

  saveApplications(applications: CreatorApplication[]) {
    writeStorage(STORAGE_KEYS.applications, applications)
  },

  updateApplication(id: string, status: CreatorApplication['status']) {
    this.saveApplications(
      this.getApplications().map((item) =>
        item.id === id ? { ...item, status } : item,
      ),
    )
  },

  getUsers: () => readStorage<AdminUser[]>(STORAGE_KEYS.users, []),

  saveUsers(users: AdminUser[]) {
    writeStorage(STORAGE_KEYS.users, users)
  },

  updateUser(id: string, updates: Partial<AdminUser>) {
    this.saveUsers(
      this.getUsers().map((item) =>
        item.id === id ? { ...item, ...updates } : item,
      ),
    )
  },
}
