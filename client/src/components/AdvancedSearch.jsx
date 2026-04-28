import { useState } from 'react'

export default function AdvancedSearch({ onFilter, isDark }) {
  const [showAdvanced, setShowAdvanced] = useState(false)
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [priority, setPriority] = useState('')
  const [hasChecklist, setHasChecklist] = useState(false)
  const [isFavorite, setIsFavorite] = useState(false)

  const handleSearch = () => {
    onFilter({
      startDate,
      endDate,
      priority,
      hasChecklist,
      isFavorite
    })
  }

  const handleReset = () => {
    setStartDate('')
    setEndDate('')
    setPriority('')
    setHasChecklist(false)
    setIsFavorite(false)
    onFilter({
      startDate: '',
      endDate: '',
      priority: '',
      hasChecklist: false,
      isFavorite: false
    })
  }

  return (
    <div className={`rounded-lg border-2 p-4 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
      <button
        onClick={() => setShowAdvanced(!showAdvanced)}
        className={`flex items-center gap-2 font-bold ${isDark ? 'text-gray-200 hover:text-white' : 'text-gray-700 hover:text-gray-900'}`}
      >
        <span>🔍 Advanced Search</span>
        <span className="text-xl">{showAdvanced ? '▼' : '▶'}</span>
      </button>

      {showAdvanced && (
        <div className="mt-4 space-y-4">
          {/* Date Range */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                📅 From Date
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className={`w-full px-3 py-2 rounded border-2 ${isDark ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-300'}`}
              />
            </div>
            <div>
              <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                📅 To Date
              </label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className={`w-full px-3 py-2 rounded border-2 ${isDark ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-300'}`}
              />
            </div>
          </div>

          {/* Priority Filter */}
          <div>
            <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              🎯 Priority
            </label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className={`w-full px-3 py-2 rounded border-2 ${isDark ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-300'}`}
            >
              <option value="">All Priorities</option>
              <option value="high">🔴 High</option>
              <option value="medium">🟡 Medium</option>
              <option value="low">🟢 Low</option>
            </select>
          </div>

          {/* Checkboxes */}
          <div className="space-y-2">
            <label className={`flex items-center gap-2 cursor-pointer ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              <input
                type="checkbox"
                checked={hasChecklist}
                onChange={(e) => setHasChecklist(e.target.checked)}
                className="w-4 h-4"
              />
              <span>✅ With Checklist</span>
            </label>
            <label className={`flex items-center gap-2 cursor-pointer ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              <input
                type="checkbox"
                checked={isFavorite}
                onChange={(e) => setIsFavorite(e.target.checked)}
                className="w-4 h-4"
              />
              <span>⭐ Favorites Only</span>
            </label>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 pt-2">
            <button
              onClick={handleSearch}
              className="flex-1 btn-gradient text-white font-bold py-2 rounded-lg hover:shadow-glow-md transition"
            >
              🔍 Search
            </button>
            <button
              onClick={handleReset}
              className={`flex-1 ${isDark ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-800'} font-bold py-2 rounded-lg transition`}
            >
              🔄 Reset
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
