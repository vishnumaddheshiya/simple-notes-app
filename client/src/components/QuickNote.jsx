import { useState } from 'react'

export default function QuickNote({ onQuickNote, isDark }) {
  const [showQuick, setShowQuick] = useState(false)
  const [quickContent, setQuickContent] = useState('')

  const handleQuickSubmit = async () => {
    if (quickContent.trim()) {
      const quickNote = {
        title: `Quick Note - ${new Date().toLocaleString()}`,
        content: quickContent.trim(),
        tags: ['quick-note'],
        color: 'yellow',
        category: 'general',
        priority: 'medium',
        isFavorite: false,
        isPinned: false,
        isPrivate: false
      }
      
      await onQuickNote(quickNote)
      setQuickContent('')
      setShowQuick(false)
    }
  }

  return (
    <>
      {/* Quick Note Button */}
      <button
        onClick={() => setShowQuick(true)}
        className={`fixed bottom-20 left-6 px-4 py-3 rounded-full shadow-lg flex items-center gap-2 font-bold transition transform hover:scale-110 z-40 ${
          isDark
            ? 'bg-yellow-600 text-white hover:bg-yellow-700'
            : 'bg-yellow-400 text-white hover:bg-yellow-500'
        }`}
        title="Quick Note"
      >
        ⚡ Quick
      </button>

      {/* Quick Note Modal */}
      {showQuick && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-2xl max-w-md w-full p-6 animate-fade-in-up`}>
            <div className="flex justify-between items-center mb-4">
              <h3 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>
                ⚡ Quick Note
              </h3>
              <button
                onClick={() => setShowQuick(false)}
                className={`text-2xl ${isDark ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-800'}`}
              >
                ✕
              </button>
            </div>

            <textarea
              value={quickContent}
              onChange={(e) => setQuickContent(e.target.value)}
              placeholder="Type your quick note..."
              className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2 resize-none h-32 ${
                isDark
                  ? 'bg-gray-700 border-gray-600 text-white focus:border-blue-500 focus:ring-blue-400'
                  : 'bg-white border-gray-300 text-gray-800 focus:border-blue-500 focus:ring-blue-100'
              }`}
              autoFocus
            />

            <div className="mt-4 flex gap-2">
              <button
                onClick={handleQuickSubmit}
                className="flex-1 btn-gradient text-white font-bold py-2 rounded-lg hover:shadow-glow-md transition"
              >
                💾 Save
              </button>
              <button
                onClick={() => setShowQuick(false)}
                className={`flex-1 ${isDark ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-800'} font-bold py-2 rounded-lg transition`}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
