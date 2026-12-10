
export type ForecastStatus = 'Active' | 'Pending' | 'Resolved' | 'Archived'

export type PostType = 'Announcement' | 'Editorial'

export type PostStatus = 'Published' | 'Draft' | 'Scheduled'

export type CreatorStatus = 'Active' | 'Suspended' | 'Pending'

export type ApplicationStatus = 'Pending' | 'Approved' | 'Rejected'

export type UserStatus = 'Active' | 'Suspended'

export interface AdminForecast {
  id: string
  question: string
  category: string
  creator: string
  image?: string
  yesPercentage: number
  noPercentage: number
  participants: number
  status: ForecastStatus
  deadline: string
  createdAt: string
}

export interface AdminPost {
  id: string
  title: string
  excerpt: string
  type: PostType
  status: PostStatus
  author: string
  publishedAt: string
  createdAt: string
}

export interface AdminCreator {
  id: string
  name: string
  username: string
  email: string
  forecasts: number
  reputation: number
  status: CreatorStatus
  joinedAt: string
}

export interface CreatorApplication {
  id: string
  name: string
  username: string
  email: string
  experience: string
  reason: string
  status: ApplicationStatus
  submittedAt: string
}

export interface AdminUser {
  id: string
  name: string
  username: string
  email: string
  forecasts: number
  reputation: number
  status: UserStatus
  joinedAt: string
}

export interface AdminData {
  forecasts: AdminForecast[]
  posts: AdminPost[]
  creators: AdminCreator[]
  applications: CreatorApplication[]
  users: AdminUser[]
}
