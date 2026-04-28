import { useState, useEffect } from 'react'

export default function AnalyticsDashboard({ notes }) {
  const [analytics, setAnalytics] = useState(null)

  useEffect(() => {
    calculateAnalytics()
  }, [notes])

  const calculateAnalytics = () => {
    const total = notes.length
    const pinned = notes.filter(n => n.isPinned).length
    const favorites = notes.filter(n => n.isFavorite).length
    const byCategory = {}
    const byPriority = { high: 0, medium: 0, low: 0 }
    const byColor = { blue: 0, red: 0, green: 0, yellow: 0, purple: 0, pink: 0 }
    const private_notes = notes.filter(n => n.isPrivate).length
    const withChecklists = notes.filter(n => n.checklist?.length > 0).length
    const completedChecklists = notes.reduce((sum, n) => sum + (n.checklist?.filter(c => c.completed).length || 0), 0)
    const totalChecklistItems = notes.reduce((sum, n) => sum + (n.checklist?.length || 0), 0)

    notes.forEach(n => {
      byCategory[n.category] = (byCategory[n.category] || 0) + 1
      if (n.priority) byPriority[n.priority]++
      if (n.color) byColor[n.color]++
    })

    const avgChars = total > 0 ? Math.round(notes.reduce((sum, n) => sum + n.content.length, 0) / total) : 0
    const avgTags = total > 0 ? (notes.reduce((sum, n) => sum + (n.tags?.length || 0), 0) / total).toFixed(1) : 0

    setAnalytics({
      total,
      pinned,
      favorites,
      byCategory,
      byPriority,
      byColor,
      private_notes,
      withChecklists,
      completedChecklists,
      totalChecklistItems,
      avgChars,
      avgTags,
      mostUsedCategory: Object.entries(byCategory).sort(([,a], [,b]) => b - a)[0]?.[0] || 'N/A',
      mostUsedColor: Object.entries(byColor).sort(([,a], [,b]) => b - a)[0]?.[0] || 'N/A'
    })
  }

  if (!analytics) {
    return <div className="text-center text-gray-500">Loading analytics...</div>
  }

  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-gradient">📊 Analytics Dashboard</h3>

      {/* Main Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {[
          { label: 'Total Notes', value: analytics.total, color: 'blue' },
          { label: 'Pinned', value: analytics.pinned, color: 'yellow' },
          { label: '⭐ Favorites', value: analytics.favorites, color: 'pink' },
          { label: '🔒 Private', value: analytics.private_notes, color: 'purple' },
          { label: 'Avg Chars', value: analytics.avgChars, color: 'green' },
          { label: 'Avg Tags', value: analytics.avgTags, color: 'red' }
        ].map((stat, idx) => (
          <div
            key={idx}
            className={`${
              stat.color === 'blue' ? 'bg-blue-100 text-blue-700' :
              stat.color === 'yellow' ? 'bg-yellow-100 text-yellow-700' :
              stat.color === 'pink' ? 'bg-pink-100 text-pink-700' :
              stat.color === 'purple' ? 'bg-purple-100 text-purple-700' :
              stat.color === 'green' ? 'bg-green-100 text-green-700' :
              'bg-red-100 text-red-700'
            } p-4 rounded-lg text-center font-semibold`}
          >
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className="text-xs mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Priority Distribution */}
      <div className="bg-white rounded-lg p-4 shadow-md">
        <h4 className="font-bold mb-3">🎯 Priority Distribution</h4>
        <div className="space-y-2">
          {Object.entries(analytics.byPriority).map(([priority, count]) => (
            <div key={priority} className="flex items-center gap-2">
              <span className="w-24 capitalize font-semibold">{priority}</span>
              <div className="flex-1 bg-gray-200 rounded-full h-6">
                <div
                  className={`h-6 rounded-full flex items-center justify-center text-white font-bold text-sm ${
                    priority === 'high' ? 'bg-red-500' :
                    priority === 'medium' ? 'bg-yellow-500' :
                    'bg-green-500'
                  }`}
                  style={{ width: `${analytics.total > 0 ? (count / analytics.total) * 100 : 0}%` }}
                >
                  {count > 0 && count}
                </div>
              </div>
              <span className="w-12 text-right">{Math.round((count / analytics.total) * 100)}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="bg-white rounded-lg p-4 shadow-md">
        <h4 className="font-bold mb-3">📂 Notes by Category</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {Object.entries(analytics.byCategory).map(([cat, count]) => (
            <div key={cat} className="bg-gradient-to-r from-blue-50 to-purple-50 p-3 rounded-lg">
              <div className="text-sm capitalize font-semibold text-gray-700">{cat}</div>
              <div className="text-xl font-bold text-blue-600">{count}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Checklist Stats */}
      {analytics.totalChecklistItems > 0 && (
        <div className="bg-white rounded-lg p-4 shadow-md">
          <h4 className="font-bold mb-3">✅ Checklist Statistics</h4>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-sm text-gray-600">Notes with Checklists</div>
              <div className="text-2xl font-bold text-green-600">{analytics.withChecklists}</div>
            </div>
            <div>
              <div className="text-sm text-gray-600">Completed Items</div>
              <div className="text-2xl font-bold text-blue-600">
                {analytics.completedChecklists}/{analytics.totalChecklistItems}
              </div>
            </div>
          </div>
          <div className="mt-3 bg-gray-200 rounded-full h-4">
            <div
              className="bg-green-500 h-4 rounded-full"
              style={{
                width: `${analytics.totalChecklistItems > 0 ? (analytics.completedChecklists / analytics.totalChecklistItems) * 100 : 0}%`
              }}
            />
          </div>
          <p className="text-xs text-gray-600 mt-2 text-center">
            {Math.round((analytics.completedChecklists / analytics.totalChecklistItems) * 100)}% Complete
          </p>
        </div>
      )}

      {/* Most Used */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-gradient-to-br from-purple-100 to-pink-100 p-4 rounded-lg">
          <div className="text-xs text-gray-600 font-semibold">Most Used Category</div>
          <div className="text-lg font-bold text-purple-700 capitalize">{analytics.mostUsedCategory}</div>
        </div>
        <div className="bg-gradient-to-br from-blue-100 to-green-100 p-4 rounded-lg">
          <div className="text-xs text-gray-600 font-semibold">Most Used Color</div>
          <div className="text-lg font-bold text-blue-700 capitalize">{analytics.mostUsedColor}</div>
        </div>
      </div>
    </div>
  )
}
