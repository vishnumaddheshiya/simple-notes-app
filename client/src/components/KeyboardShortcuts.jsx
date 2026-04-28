import { useState, useEffect } from 'react'

export default function KeyboardShortcuts({ onNewNote, onSearch, isDark }) {
  const [showHelp, setShowHelp] = useState(false)

  useEffect(() => {
    const handleKeyPress = (e) => {
      // Ctrl+N: New Note
      if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
        e.preventDefault()
        onNewNote && onNewNote()
      }
      // Ctrl+K or Ctrl+F: Search
      if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'f')) {
        e.preventDefault()
        onSearch && onSearch()
      }
      // Ctrl+?: Help
      if ((e.ctrlKey || e.metaKey) && (e.key === '?' || e.key === '/')) {
        e.preventDefault()
        setShowHelp(!showHelp)
      }
      // Escape: Close help
      if (e.key === 'Escape') {
        setShowHelp(false)
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [showHelp, onNewNote, onSearch])

  return (
    <>
      {/* Keyboard Shortcuts Help Modal */}
      {showHelp && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-2xl max-w-md w-full p-6 animate-fade-in-up`}>
            <div className="flex justify-between items-center mb-4">
              <h3 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>
                ⌨️ Keyboard Shortcuts
              </h3>
              <button
                onClick={() => setShowHelp(false)}
                className={`text-2xl ${isDark ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-800'}`}
              >
                ✕
              </button>
            </div>

            <div className={`space-y-3 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
              <div className="flex justify-between items-center">
                <span>New Note</span>
                <kbd className={`px-2 py-1 rounded ${isDark ? 'bg-gray-700' : 'bg-gray-200'} font-mono text-xs`}>
                  {navigator.platform.includes('Mac') ? '⌘' : 'Ctrl'}+N
                </kbd>
              </div>
              <div className="flex justify-between items-center">
                <span>Search Notes</span>
                <kbd className={`px-2 py-1 rounded ${isDark ? 'bg-gray-700' : 'bg-gray-200'} font-mono text-xs`}>
                  {navigator.platform.includes('Mac') ? '⌘' : 'Ctrl'}+K
                </kbd>
              </div>
              <div className="flex justify-between items-center">
                <span>Show Help</span>
                <kbd className={`px-2 py-1 rounded ${isDark ? 'bg-gray-700' : 'bg-gray-200'} font-mono text-xs`}>
                  {navigator.platform.includes('Mac') ? '⌘' : 'Ctrl'}+?
                </kbd>
              </div>
              <div className="flex justify-between items-center">
                <span>Close Menu</span>
                <kbd className={`px-2 py-1 rounded ${isDark ? 'bg-gray-700' : 'bg-gray-200'} font-mono text-xs`}>
                  Esc
                </kbd>
              </div>
            </div>

            <button
              onClick={() => setShowHelp(false)}
              className="mt-6 w-full btn-gradient text-white font-bold py-2 rounded-lg hover:shadow-glow-md transition"
            >
              Got it!
            </button>
          </div>
        </div>
      )}

      {/* Floating Help Button */}
      <button
        onClick={() => setShowHelp(true)}
        className={`fixed bottom-6 left-6 w-12 h-12 rounded-full shadow-lg flex items-center justify-center text-xl font-bold transition transform hover:scale-110 z-40 ${
          isDark
            ? 'bg-gray-700 text-white hover:bg-gray-600'
            : 'bg-white text-gray-800 hover:bg-gray-100'
        }`}
        title="Keyboard Shortcuts (Ctrl+?)"
      >
        ⌨️
      </button>
    </>
  )
}
