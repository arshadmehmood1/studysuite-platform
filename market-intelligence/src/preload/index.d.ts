import { ElectronAPI } from '@electron-toolkit/preload'

export interface Project {
  id: number
  name: string
  description: string
  url: string
  source: string
  tags: string
  mis_score: number
  search_volume: number
  competition_difficulty: number
  trend_coefficient: number
  complexity: number
  track: string
  status: string
  created_at: string
  updated_at: string
}

export interface MarketIntelAPI {
  getProjects: () => Promise<Project[]>
  addProject: (project: Omit<Project, 'id' | 'created_at' | 'updated_at'>) => Promise<number>
  deleteProject: (id: number) => Promise<void>
  startScan: (source: string) => Promise<{ success: boolean; message: string }>
}

declare global {
  interface Window {
    electron: ElectronAPI
    api: MarketIntelAPI
  }
}
