import { useState } from 'react'

export default function NoteHistory({ note, isDark }) {
  const [showHistory, setShowHistory] = useState(false)

  if (!note.history || note.history.length === 0) {
    return null
  }

  return (
    <>
      <button
        onClick={() => setShowHistory(true)}
        className={`text-xs px-2 py-1 rounded ${isDark ? 'bg-gray-700 text-gray-200 hover:bg-gray-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
      >
        📜 View History
      </button>

      {showHistory && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-2xl max-w-2xl w-full max-h-96 overflow-y-auto p-6`}>
            <div className="flex justify-between items-center mb-4">
              <h3 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>
                📜 Note History
              </h3>
              <button
                onClick={() => setShowHistory(false)}
                className={`text-2xl ${isDark ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-800'}`}
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              {note.history.map((revision, idx) => (
                <div key={idx} className={`p-4 rounded-lg border-2 ${isDark ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <div className={`flex justify-between items-start mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    <span className="font-semibold">
                      v{note.history.length - idx}
                    </span>
                    <span className="text-xs">
                      {new Date(revision.timestamp).toLocaleString()}
                    </span>
                  </div>
                  <p className={`text-sm line-clamp-3 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    {revision.content}
                  </p>
                </div>
              ))}
            </div>

            <button
              onClick={() => setShowHistory(false)}
              className="mt-6 w-full btn-gradient text-white font-bold py-2 rounded-lg"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  )
}
