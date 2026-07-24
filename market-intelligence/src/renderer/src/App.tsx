import { useEffect, useState } from 'react'
import { Search, TrendingUp, Plus, RefreshCw, Trash2, ExternalLink, Zap, ShieldAlert, Globe, Lightbulb } from 'lucide-react'
import { Project } from '../../preload/index.d'
import { cn } from './lib/utils'

function App(): React.JSX.Element {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [isScanning, setIsScanning] = useState(false)
  const [activeTrack, setActiveTrack] = useState<'StudySuite' | 'Standalone'>('StudySuite')

  useEffect(() => {
    fetchProjects()
  }, [])

  const fetchProjects = async () => {
    setLoading(true)
    try {
      const data = await window.api.getProjects()
      setProjects(data)
    } finally {
      setLoading(false)
    }
  }

  const handleStartScan = async (source: string) => {
    setIsScanning(true)
    try {
      await window.api.startScan(source)
      // Simulate/Wait for scan
      setTimeout(fetchProjects, 3000)
    } finally {
      setIsScanning(false)
    }
  }

  const handleDelete = async (id: number) => {
    await window.api.deleteProject(id)
    fetchProjects()
  }

  const filteredProjects = projects.filter(p => p.track === activeTrack)

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <div className="bg-primary/20 p-2 rounded-lg">
              <Zap className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">Market Intelligence Hub</h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search ideas..."
                className="bg-secondary/50 border border-border rounded-full pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all w-64"
              />
            </div>
            <button className="glass-button px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Add Custom Idea
            </button>
          </div>
        </div>
      </header>

      <main className="container py-8 px-6 max-w-7xl mx-auto">
        {/* Track Switcher */}
        <div className="flex gap-1 p-1 bg-secondary/50 rounded-xl mb-8 w-fit">
          <button
            onClick={() => setActiveTrack('StudySuite')}
            className={cn(
              "px-6 py-2 rounded-lg text-sm font-medium transition-all",
              activeTrack === 'StudySuite' ? "bg-primary text-primary-foreground shadow-lg" : "hover:bg-secondary"
            )}
          >
            StudySuite Ecosystem
          </button>
          <button
            onClick={() => setActiveTrack('Standalone')}
            className={cn(
              "px-6 py-2 rounded-lg text-sm font-medium transition-all",
              activeTrack === 'Standalone' ? "bg-primary text-primary-foreground shadow-lg" : "hover:bg-secondary"
            )}
          >
            Standalone MVP Hunt
          </button>
        </div>

        {/* Hero Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          <div className="glass-card p-6 border-l-4 border-l-purple-500">
            <div className="flex items-center justify-between mb-4">
              <TrendingUp className="w-6 h-6 text-purple-400" />
              <span className="text-[10px] bg-purple-500/10 text-purple-400 px-2 py-0.5 rounded-full uppercase font-bold tracking-wider">Avg MIS</span>
            </div>
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-tight">Market Intensity</h3>
            <p className="text-3xl font-bold mt-1">84.2</p>
          </div>

          <div className="glass-card p-6 border-l-4 border-l-blue-500">
            <div className="flex items-center justify-between mb-4">
              <ShieldAlert className="w-6 h-6 text-blue-400" />
              <span className="text-[10px] bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded-full uppercase font-bold tracking-wider">Active Scans</span>
            </div>
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-tight">Total Opportunities</h3>
            <p className="text-3xl font-bold mt-1">{projects.length}</p>
          </div>

          <div className="glass-card p-6 border-l-4 border-l-green-500">
            <div className="flex items-center justify-between mb-4">
              <Globe className="w-6 h-6 text-green-400" />
              <span className="text-[10px] bg-green-500/10 text-green-400 px-2 py-0.5 rounded-full uppercase font-bold tracking-wider">Live Sources</span>
            </div>
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-tight">Scanned Sources</h3>
            <p className="text-3xl font-bold mt-1">4</p>
          </div>

          <div className="glass-card p-6 border-l-4 border-l-orange-500">
            <div className="flex items-center justify-between mb-4">
              <Lightbulb className="w-6 h-6 text-orange-400" />
              <span className="text-[10px] bg-orange-500/10 text-orange-400 px-2 py-0.5 rounded-full uppercase font-bold tracking-wider">Top Rec</span>
            </div>
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-tight">Build Readiness</h3>
            <p className="text-3xl font-bold mt-1">High</p>
          </div>
        </div>

        {/* Section Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Detected Market Gaps</h2>
            <p className="text-muted-foreground">Identifying underserviced niches based on search trends and competitor gaps.</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => handleStartScan('producthunt')}
              disabled={isScanning}
              className="glass-button px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 disabled:opacity-50"
            >
              <RefreshCw className={cn("w-4 h-4", isScanning && "animate-spin")} />
              Scan ProductHunt
            </button>
            <button
              onClick={() => handleStartScan('github')}
              disabled={isScanning}
              className="glass-button px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 disabled:opacity-50"
            >
              <RefreshCw className={cn("w-4 h-4", isScanning && "animate-spin")} />
              Star Velocity Check
            </button>
          </div>
        </div>

        {/* Project List */}
        <div className="grid gap-4">
          {loading ? (
            <div className="h-64 flex flex-col items-center justify-center text-muted-foreground glass-card">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
              Parsing market data...
            </div>
          ) : filteredProjects.length === 0 ? (
            <div className="h-64 flex flex-col items-center justify-center text-muted-foreground glass-card border-dashed">
              <ShieldAlert className="w-12 h-12 mb-4 opacity-20" />
              <p>No {activeTrack} opportunities detected in the latest scan cycle.</p>
            </div>
          ) : (
            filteredProjects.map((project) => (
              <div key={project.id} className="glass-card p-5 flex items-center justify-between group-hover:border-primary/40 transition-all hover:bg-white/5">
                <div className="flex items-start gap-4">
                  <div className="bg-secondary p-3 rounded-xl border border-border">
                    <ExternalLink className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-bold text-lg">{project.name}</h4>
                      <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full uppercase font-bold tracking-wider">{project.source}</span>
                      {project.complexity && (
                        <span className="text-[10px] bg-orange-500/10 text-orange-400 px-2 py-0.5 rounded-full uppercase font-bold tracking-wider">Complexity: {project.complexity}/10</span>
                      )}
                    </div>
                    <p className="text-muted-foreground text-sm line-clamp-1 max-w-xl">{project.description}</p>
                    <div className="flex items-center gap-4 mt-3">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs text-muted-foreground">MIS:</span>
                        <span className="text-xs font-bold text-green-400">{project.mis_score}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs text-muted-foreground">Volume:</span>
                        <span className="text-xs font-bold capitalize">{project.search_volume.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs text-muted-foreground">Difficulty:</span>
                        <span className="text-xs font-bold capitalize">{project.competition_difficulty}/100</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => window.open(project.url, '_blank')}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors text-muted-foreground"
                    title="View Source"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleDelete(project.id)}
                    className="p-2 hover:bg-red-500/20 hover:text-red-400 rounded-lg transition-colors text-muted-foreground"
                    title="Dismiss"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                  <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-bold shadow-lg hover:shadow-primary/20 transition-all hover:-translate-y-0.5">
                    Build MVP
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </main>
      <footer className="fixed bottom-6 left-8 right-8 flex justify-between items-center text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
        <div>System Status: <span className="text-green-500">Operational</span></div>
        <div>Last Scanned: 2 hours ago</div>
        <div>Database: SQLite Local</div>
      </footer>
    </div>
  )
}

export default App
