'use client'

import { useState, useEffect } from 'react'
import { Calculator, Settings, LayoutDashboard, Trash2, Copy, Plus, Search, Download, Moon, Sun, Check, X } from 'lucide-react'
import { CanvasPreview } from '@/components/CanvasPreview'
import { CalculationCard } from '@/components/CalculationCard'
import { Toast } from '@/components/Toast'

interface Calculation {
  id: string
  name: string
  originalWidth: number
  originalHeight: number
  targetRatio: string
  calculatedWidth: number
  calculatedHeight: number
  date: string
  description: string
}

const initialData: Calculation[] = [
  {
    id: '1',
    name: 'Hero Banner 16:9',
    originalWidth: 1920,
    originalHeight: 1080,
    targetRatio: '16:9',
    calculatedWidth: 1920,
    calculatedHeight: 1080,
    date: '2024-03-15',
    description: 'Standard widescreen hero banner for landing page header section with full viewport coverage.'
  },
  {
    id: '2',
    name: 'Instagram Post 4:5',
    originalWidth: 1080,
    originalHeight: 1080,
    targetRatio: '4:5',
    calculatedWidth: 864,
    calculatedHeight: 1080,
    date: '2024-03-14',
    description: 'Portrait format for Instagram feed posts requiring vertical emphasis and maximum engagement.'
  },
  {
    id: '3',
    name: 'YouTube Thumbnail',
    originalWidth: 1920,
    originalHeight: 1080,
    targetRatio: '16:9',
    calculatedWidth: 1920,
    calculatedHeight: 1080,
    date: '2024-03-13',
    description: 'High resolution thumbnail for video content platform with clickable appeal.'
  },
  {
    id: '4',
    name: 'Story Format 9:16',
    originalWidth: 1080,
    originalHeight: 1920,
    targetRatio: '9:16',
    calculatedWidth: 1080,
    calculatedHeight: 1920,
    date: '2024-03-12',
    description: 'Full screen vertical stories optimized for mobile-first content consumption.'
  },
  {
    id: '5',
    name: 'Square Profile 1:1',
    originalWidth: 800,
    originalHeight: 600,
    targetRatio: '1:1',
    calculatedWidth: 600,
    calculatedHeight: 600,
    date: '2024-03-11',
    description: 'Cropped square format for social media profile pictures and avatars.'
  },
  {
    id: '6',
    name: 'Cinema Scope 2.39:1',
    originalWidth: 3840,
    originalHeight: 2160,
    targetRatio: '2.39:1',
    calculatedWidth: 3840,
    calculatedHeight: 1607,
    date: '2024-03-10',
    description: 'Anamorphic widescreen for cinematic presentation headers and film content.'
  },
  {
    id: '7',
    name: 'Mobile Banner 6:19',
    originalWidth: 1200,
    originalHeight: 800,
    targetRatio: '6:19',
    calculatedWidth: 253,
    calculatedHeight: 800,
    date: '2024-03-09',
    description: 'Ultra-wide mobile advertisement banner format for app interfaces.'
  },
  {
    id: '8',
    name: 'LinkedIn Cover',
    originalWidth: 1584,
    originalHeight: 396,
    targetRatio: '4:1',
    calculatedWidth: 1584,
    calculatedHeight: 396,
    date: '2024-03-08',
    description: 'Professional network cover image with panoramic layout for business profiles.'
  },
  {
    id: '9',
    name: 'Pinterest Pin 2:3',
    originalWidth: 1000,
    originalHeight: 1000,
    targetRatio: '2:3',
    calculatedWidth: 667,
    calculatedHeight: 1000,
    date: '2024-03-07',
    description: 'Optimized vertical pin for discovery platform algorithm and home feed.'
  },
  {
    id: '10',
    name: 'Twitter Header 3:1',
    originalWidth: 1500,
    originalHeight: 500,
    targetRatio: '3:1',
    calculatedWidth: 1500,
    calculatedHeight: 500,
    date: '2024-03-06',
    description: 'Social media header with wide aspect for brand banners and campaigns.'
  },
  {
    id: '11',
    name: 'A4 Print 210:297',
    originalWidth: 2480,
    originalHeight: 3508,
    targetRatio: '210:297',
    calculatedWidth: 2480,
    calculatedHeight: 3508,
    date: '2024-03-05',
    description: 'Standard ISO A4 paper size for print design mockups and stationery.'
  },
  {
    id: '12',
    name: 'Widescreen 21:9',
    originalWidth: 2560,
    originalHeight: 1440,
    targetRatio: '21:9',
    calculatedWidth: 2560,
    calculatedHeight: 1097,
    date: '2024-03-04',
    description: 'Ultra-wide monitor format for immersive backgrounds and gaming content.'
  }
]

export default function Home() {
  const [activeTab, setActiveTab] = useState('home')
  const [items, setItems] = useState<Calculation[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('date')
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null)
  const [darkMode, setDarkMode] = useState(true)
  const [userName, setUserName] = useState('Designer')
  
  const [origWidth, setOrigWidth] = useState('')
  const [origHeight, setOrigHeight] = useState('')
  const [targetRatio, setTargetRatio] = useState('16:9')
  const [calcResult, setCalcResult] = useState<{width: number, height: number} | null>(null)
  const [errors, setErrors] = useState<{[key: string]: string}>({})
  
  useEffect(() => {
    const saved = localStorage.getItem('quickratio_calculations')
    if (saved) {
      setItems(JSON.parse(saved))
    } else {
      setItems(initialData)
    }
    const savedDark = localStorage.getItem('quickratio_darkmode')
    if (savedDark) {
      setDarkMode(savedDark === 'true')
    }
    const savedName = localStorage.getItem('quickratio_username')
    if (savedName) {
      setUserName(savedName)
    }
    setLoading(false)
  }, [])
  
  useEffect(() => {
    if (!loading) {
      localStorage.setItem('quickratio_calculations', JSON.stringify(items))
    }
  }, [items, loading])
  
  useEffect(() => {
    localStorage.setItem('quickratio_darkmode', darkMode.toString())
  }, [darkMode])
  
  useEffect(() => {
    localStorage.setItem('quickratio_username', userName)
  }, [userName])
  
  const filteredItems = items.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.description.toLowerCase().includes(searchQuery.toLowerCase())
  ).sort((a, b) => {
    if (sortBy === 'date') return new Date(b.date).getTime() - new Date(a.date).getTime()
    if (sortBy === 'name') return a.name.localeCompare(b.name)
    return 0
  })
  
  const handleCalculate = () => {
    const newErrors: {[key: string]: string} = {}
    if (!origWidth || isNaN(Number(origWidth)) || Number(origWidth) <= 0) newErrors.width = 'Enter valid width'
    if (!origHeight || isNaN(Number(origHeight)) || Number(origHeight) <= 0) newErrors.height = 'Enter valid height'
    if (!targetRatio.includes(':')) newErrors.ratio = 'Use format like 16:9'
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    
    const ow = Number(origWidth)
    const oh = Number(origHeight)
    const ratioParts = targetRatio.split(':')
    if (ratioParts.length !== 2) {
      setErrors({...newErrors, ratio: 'Invalid format'})
      return
    }
    const rw = Number(ratioParts[0])
    const rh = Number(ratioParts[1])
    
    if (!rw || !rh || rw <= 0 || rh <= 0 || isNaN(rw) || isNaN(rh)) {
      setErrors({...newErrors, ratio: 'Invalid ratio values'})
      return
    }
    
    const targetAspect = rw / rh
    const originalAspect = ow / oh
    
    let finalWidth = ow
    let finalHeight = oh
    
    if (originalAspect > targetAspect) {
      finalWidth = oh * targetAspect
    } else {
      finalHeight = ow / targetAspect
    }
    
    setCalcResult({width: Math.round(finalWidth), height: Math.round(finalHeight)})
    setErrors({})
  }
  
  const saveCalculation = () => {
    if (!calcResult) return
    const newItem: Calculation = {
      id: Date.now().toString(),
      name: `Calculation ${items.length + 1}`,
      originalWidth: Number(origWidth),
      originalHeight: Number(origHeight),
      targetRatio,
      calculatedWidth: calcResult.width,
      calculatedHeight: calcResult.height,
      date: new Date().toISOString().split('T')[0],
      description: `Converted ${origWidth}×${origHeight} to ${targetRatio} ratio preserving visual composition.`
    }
    setItems([newItem, ...items])
    setToast({message: 'Calculation saved to library', type: 'success'})
  }
  
  const deleteItem = (id: string) => {
    setItems(items.filter(i => i.id !== id))
    setToast({message: 'Calculation removed', type: 'success'})
  }
  
  const copyCSS = (width: number, height: number) => {
    const css = `aspect-ratio: ${width} / ${height};`
    navigator.clipboard.writeText(css)
    setToast({message: 'CSS copied to clipboard', type: 'success'})
  }
  
  const exportData = () => {
    const data = JSON.stringify(items, null, 2)
    navigator.clipboard.writeText(data)
    setToast({message: 'JSON data copied to clipboard', type: 'success'})
  }
  
  const clearForm = () => {
    setOrigWidth('')
    setOrigHeight('')
    setTargetRatio('16:9')
    setCalcResult(null)
    setErrors({})
  }
  
  const loadExample = () => {
    setOrigWidth('1920')
    setOrigHeight('1080')
    setTargetRatio('16:9')
    setCalcResult({width: 1920, height: 1080})
  }
  
  const totalItems = items.length
  const avgRatio = items.length > 0 
    ? (items.reduce((acc, item) => {
        const parts = item.targetRatio.split(':')
        if (parts.length === 2) {
          const w = Number(parts[0])
          const h = Number(parts[1])
          if (!isNaN(w) && !isNaN(h) && h !== 0) {
            return acc + (w/h)
          }
        }
        return acc
      }, 0) / items.length).toFixed(2)
    : '0'
  
  const todaysCount = items.filter(i => i.date === new Date().toISOString().split('T')[0]).length
  
  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--bg-base)]">
        <div className="h-12 border-b border-[var(--border-default)] bg-[var(--bg-raised)] animate-pulse" />
        <div className="max-w-[1200px] mx-auto px-4 py-6">
          <div className="h-8 w-48 bg-[var(--bg-raised)] rounded animate-pulse mb-6" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="h-64 bg-[var(--bg-raised)] rounded-lg animate-pulse" />
            <div className="h-64 bg-[var(--bg-raised)] rounded-lg animate-pulse" />
          </div>
        </div>
      </div>
    )
  }
  
  return (
    <div className={`min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] ${darkMode ? 'dark' : ''}`}>
      <nav className="sticky top-0 z-50 h-12 border-b border-[var(--border-default)] bg-[var(--bg-raised)]">
        <div className="max-w-[1200px] mx-auto px-4 h-full flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Calculator className="w-5 h-5 text-[var(--accent)]" />
            <span className="font-semibold text-sm tracking-tight">QuickRatio</span>
          </div>
          <div className="flex items-center gap-1">
            {[
              {id: 'home', label: 'Calculator'},
              {id: 'dashboard', label: 'Dashboard'},
              {id: 'settings', label: 'Settings'}
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 text-[13px] font-medium rounded-md transition-colors ${
                  activeTab === tab.id 
                    ? 'text-[var(--accent)] bg-[var(--accent)]/10' 
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>
      
      <main className="max-w-[1200px] mx-auto px-4 py-6">
        {activeTab === 'home' && (
          <div className="space-y-6">
            <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <h1 className="text-lg font-semibold tracking-tight">Aspect Ratio Calculator</h1>
                <button
                  onClick={clearForm}
                  className="text-[12px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  Clear
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-[13px] font-medium text-[var(--text-secondary)] mb-1.5">
                      Original Width (px)
                    </label>
                    <input
                      type="number"
                      value={origWidth}
                      onChange={(e) => setOrigWidth(e.target.value)}
                      placeholder="e.g., 1920"
                      className={`w-full h-8 px-2.5 bg-transparent border rounded-md text-[13px] transition-colors ${
                        errors.width ? 'border-[var(--color-error)]' : 'border-[var(--border-default)] focus:border-[var(--accent)]'
                      } focus:outline-none focus:ring-1 focus:ring-[var(--accent)]/20`}
                    />
                    {errors.width && (
                      <p className="mt-1 text-[12px] text-[var(--color-error)]">{errors.width}</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-[13px] font-medium text-[var(--text-secondary)] mb-1.5">
                      Original Height (px)
                    </label>
                    <input
                      type="number"
                      value={origHeight}
                      onChange={(e) => setOrigHeight(e.target.value)}
                      placeholder="e.g., 1080"
                      className={`w-full h-8 px-2.5 bg-transparent border rounded-md text-[13px] transition-colors ${
                        errors.height ? 'border-[var(--color-error)]' : 'border-[var(--border-default)] focus:border-[var(--accent)]'
                      } focus:outline-none focus:ring-1 focus:ring-[var(--accent)]/20`}
                    />
                    {errors.height && (
                      <p className="mt-1 text-[12px] text-[var(--color-error)]">{errors.height}</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-[13px] font-medium text-[var(--text-secondary)] mb-1.5">
                      Target Ratio (e.g., 16:9)
                    </label>
                    <input
                      type="text"
                      value={targetRatio}
                      onChange={(e) => setTargetRatio(e.target.value)}
                      placeholder="e.g., 16:9"
                      className={`w-full h-8 px-2.5 bg-transparent border rounded-md text-[13px] transition-colors ${
                        errors.ratio ? 'border-[var(--color-error)]' : 'border-[var(--border-default)] focus:border-[var(--accent)]'
                      } focus:outline-none focus:ring-1 focus:ring-[var(--accent)]/20`}
                    />
                    {errors.ratio && (
                      <p className="mt-1 text-[12px] text-[var(--color-error)]">{errors.ratio}</p>
                    )}
                  </div>
                  
                  <div className="flex gap-2 pt-2">
                    <button
                      onClick={handleCalculate}
                      className="h-8 px-4 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-[13px] font-medium rounded-md transition-colors"
                    >
                      Calculate
                    </button>
                    <button
                      onClick={loadExample}
                      className="h-8 px-4 border border-[var(--border-default)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-hover)] text-[var(--text-secondary)] text-[13px] font-medium rounded-md transition-colors"
                    >
                      Load Example
                    </button>
                  </div>
                </div>
                
                <div className="bg-[var(--bg-base)] border border-[var(--border-default)] rounded-lg p-4 flex flex-col">
                  {calcResult && origWidth && origHeight ? (
                    <div className="w-full space-y-4">
                      <CanvasPreview
                        originalWidth={Number(origWidth)}
                        originalHeight={Number(origHeight)}
                        calculatedWidth={calcResult.width}
                        calculatedHeight={calcResult.height}
                        targetRatio={targetRatio}
                      />
                      <div className="text-center space-y-1">
                        <p className="text-[13px] font-medium font-mono">
                          {calcResult.width} × {calcResult.height}px
                        </p>
                        <p className="text-[12px] text-[var(--text-secondary)]">
                          {targetRatio} aspect ratio
                        </p>
                      </div>
                      <div className="flex gap-2 justify-center">
                        <button
                          onClick={() => copyCSS(calcResult.width, calcResult.height)}
                          className="h-8 px-3 border border-[var(--border-default)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-hover)] rounded-md text-[13px] font-medium flex items-center gap-2 transition-colors"
                        >
                          <Copy className="w-4 h-4" />
                          Copy CSS
                        </button>
                        <button
                          onClick={saveCalculation}
                          className="h-8 px-3 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white rounded-md text-[13px] font-medium flex items-center gap-2 transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                          Save
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-[var(--text-tertiary)]">
                      <Calculator className="w-8 h-8 mb-2 opacity-50" />
                      <p className="text-[13px]">Enter dimensions to preview crop area</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold tracking-tight">Saved Calculations</h2>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search calculations..."
                      className="h-8 w-48 pl-9 pr-3 bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-md text-[13px] focus:border-[var(--accent)] focus:outline-none transition-colors"
                    />
                  </div>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="h-8 px-2 bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-md text-[13px] focus:border-[var(--accent)] focus:outline-none cursor-pointer"
                  >
                    <option value="date">Sort by Date</option>
                    <option value="name">Sort by Name</option>
                  </select>
                </div>
              </div>
              
              {filteredItems.length === 0 ? (
                <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-8 text-center">
                  <Calculator className="w-12 h-12 mx-auto mb-3 text-[var(--text-tertiary)]" />
                  <p className="text-[14px] font-medium text-[var(--text-secondary)] mb-1">No calculations found</p>
                  <p className="text-[13px] text-[var(--text-tertiary)] mb-4">Calculate and save your first aspect ratio conversion</p>
                  <button
                    onClick={loadExample}
                    className="h-8 px-4 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-[13px] font-medium rounded-md transition-colors"
                  >
                    Try Example
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredItems.map((item) => (
                    <CalculationCard
                      key={item.id}
                      item={item}
                      onDelete={deleteItem}
                      onCopy={copyCSS}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
        
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <h1 className="text-lg font-semibold tracking-tight">Dashboard</h1>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-4">
                <p className="text-[12px] font-medium text-[var(--text-secondary)] uppercase tracking-wide mb-1">Total Calculations</p>
                <p className="text-2xl font-semibold text-[var(--text-primary)] font-mono">{totalItems}</p>
              </div>
              <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-4">
                <p className="text-[12px] font-medium text-[var(--text-secondary)] uppercase tracking-wide mb-1">Average Ratio</p>
                <p className="text-2xl font-semibold text-[var(--text-primary)] font-mono">{avgRatio}:1</p>
              </div>
              <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-4">
                <p className="text-[12px] font-medium text-[var(--text-secondary)] uppercase tracking-wide mb-1">Saved Today</p>
                <p className="text-2xl font-semibold text-[var(--text-primary)] font-mono">{todaysCount}</p>
              </div>
            </div>
            
            <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-4">
              <h2 className="text-[14px] font-semibold mb-4">Recent Activity</h2>
              <div className="space-y-0">
                {items.slice(0, 5).map((item, idx) => (
                  <div key={item.id} className="flex items-center justify-between py-3 border-b border-[var(--border-default)] last:border-0">
                    <div>
                      <p className="text-[13px] font-medium">{item.name}</p>
                      <p className="text-[12px] text-[var(--text-secondary)]">{item.targetRatio} ratio • {item.date}</p>
                    </div>
                    <span className="text-[12px] font-mono text-[var(--text-tertiary)]">{item.calculatedWidth}×{item.calculatedHeight}</span>
                  </div>
                ))}
                {items.length === 0 && (
                  <p className="text-[13px] text-[var(--text-secondary)] text-center py-8">No activity recorded yet</p>
                )}
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'settings' && (
          <div className="max-w-2xl space-y-6">
            <h1 className="text-lg font-semibold tracking-tight">Settings</h1>
            
            <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-[14px] font-medium">Dark Mode</h3>
                  <p className="text-[12px] text-[var(--text-secondary)]">Toggle between dark and light theme</p>
                </div>
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className={`w-11 h-6 rounded-full transition-colors relative ${darkMode ? 'bg-[var(--accent)]' : 'bg-[var(--border-default)]'}`}
                >
                  <span className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform flex items-center justify-center ${darkMode ? 'translate-x-5' : ''}`}>
                    {darkMode ? <Moon className="w-2.5 h-2.5 text-gray-800" /> : <Sun className="w-2.5 h-2.5 text-gray-800" />}
                  </span>
                </button>
              </div>
            </div>
            
            <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-4 space-y-4">
              <h3 className="text-[14px] font-medium">Profile</h3>
              <div>
                <label className="block text-[13px] font-medium text-[var(--text-secondary)] mb-1.5">Display Name</label>
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full h-8 px-2.5 bg-transparent border border-[var(--border-default)] rounded-md text-[13px] focus:border-[var(--accent)] focus:outline-none transition-colors"
                />
              </div>
            </div>
            
            <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-4 space-y-4">
              <h3 className="text-[14px] font-medium">Data Management</h3>
              <button
                onClick={exportData}
                className="h-8 px-4 border border-[var(--border-default)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-hover)] rounded-md text-[13px] font-medium flex items-center gap-2 transition-colors"
              >
                <Download className="w-4 h-4" />
                Export Data to Clipboard
              </button>
            </div>
          </div>
        )}
      </main>
      
      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}
    </div>
  )
}