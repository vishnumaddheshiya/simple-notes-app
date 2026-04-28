import { useState, useEffect } from 'react'
import NoteForm from './components/NoteForm'
import NoteCard from './components/NoteCard'
import SearchBar from './components/SearchBar'
import ChatBot from './components/ChatBot'
import KeyboardShortcuts from './components/KeyboardShortcuts'
import AdvancedSearch from './components/AdvancedSearch'
import QuickNote from './components/QuickNote'
import './App.css'

function App() {
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedTag, setSelectedTag] = useState(null)
  const [editingNote, setEditingNote] = useState(null)
  const [darkMode, setDarkMode] = useState(false)
  const [filterCategory, setFilterCategory] = useState(null)
  const [showStats, setShowStats] = useState(true)
  const [advancedFilters, setAdvancedFilters] = useState({
    startDate: '',
    endDate: '',
    priority: '',
    hasChecklist: false,
    isFavorite: false
  })

  useEffect(() => {
    fetchNotes()
  }, [])

  const fetchNotes = async () => {
    try {
      const response = await fetch('/api/notes')
      const data = await response.json()
      setNotes(data)
    } catch (error) {
      console.error('Error fetching notes:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredNotes = notes.filter(note => {
    const matchesSearch = 
      note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.content.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesTag = !selectedTag || note.tags.includes(selectedTag)
    const matchesCategory = !filterCategory || note.category === filterCategory

    // Advanced filters
    let matchesAdvanced = true
    if (advancedFilters.startDate || advancedFilters.endDate) {
      const noteDate = new Date(note.dueDate || note.createdAt)
      if (advancedFilters.startDate) {
        const startDate = new Date(advancedFilters.startDate)
        matchesAdvanced = matchesAdvanced && noteDate >= startDate
      }
      if (advancedFilters.endDate) {
        const endDate = new Date(advancedFilters.endDate)
        endDate.setHours(23, 59, 59, 999)
        matchesAdvanced = matchesAdvanced && noteDate <= endDate
      }
    }

    if (advancedFilters.priority) {
      matchesAdvanced = matchesAdvanced && note.priority === advancedFilters.priority
    }

    if (advancedFilters.hasChecklist) {
      matchesAdvanced = matchesAdvanced && note.checklist && note.checklist.length > 0
    }

    if (advancedFilters.isFavorite) {
      matchesAdvanced = matchesAdvanced && note.isFavorite
    }
    
    return matchesSearch && matchesTag && matchesCategory && matchesAdvanced
  })

  const getAllTags = () => {
    const allTags = new Set()
    notes.forEach(note => {
      note.tags?.forEach(tag => allTags.add(tag))
    })
    return Array.from(allTags).sort()
  }

  const getAllCategories = () => {
    const cats = new Set(notes.map(n => n.category))
    return Array.from(cats).sort()
  }

  const getStats = () => ({
    total: notes.length,
    pinned: notes.filter(n => n.isPinned).length,
    favorites: notes.filter(n => n.isFavorite).length,
    categories: new Set(notes.map(n => n.category)).size,
    tags: new Set(notes.flatMap(n => n.tags || [])).size,
    dueToday: notes.filter(n => {
      if (!n.dueDate) return false
      const due = new Date(n.dueDate)
      const today = new Date()
      return due.toDateString() === today.toDateString()
    }).length,
    highPriority: notes.filter(n => n.priority === 'high').length,
    withChecklists: notes.filter(n => n.checklist && n.checklist.length > 0).length
  })

  const stats = getStats()

  const getCategoryIcon = (cat) => {
    const icons = {
      general: '📋',
      work: '💼',
      personal: '👤',
      ideas: '💡',
      todo: '✅',
      important: '⭐'
    }
    return icons[cat] || '📂'
  }

  const handleAddNote = async (noteData) => {
    try {
      if (editingNote) {
        const response = await fetch(`/api/notes/${editingNote.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(noteData),
        })
        const updatedNote = await response.json()
        setNotes(notes.map(n => n.id === editingNote.id ? updatedNote : n))
        setEditingNote(null)
      } else {
        const response = await fetch('/api/notes', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(noteData),
        })
        const newNote = await response.json()
        setNotes([newNote, ...notes])
      }
    } catch (error) {
      console.error('Error saving note:', error)
    }
  }

  const handleDeleteNote = async (id) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      try {
        await fetch(`/api/notes/${id}`, {
          method: 'DELETE',
        })
        setNotes(notes.filter(note => note.id !== id))
      } catch (error) {
        console.error('Error deleting note:', error)
      }
    }
  }

  const handlePinNote = async (id, isPinned) => {
    try {
      const note = notes.find(n => n.id === id)
      const response = await fetch(`/api/notes/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...note, isPinned }),
      })
      const updatedNote = await response.json()
      setNotes(notes.map(n => n.id === id ? updatedNote : n))
    } catch (error) {
      console.error('Error pinning note:', error)
    }
  }

  const handleToggleFavorite = async (id) => {
    try {
      const note = notes.find(n => n.id === id)
      const response = await fetch(`/api/notes/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...note, isFavorite: !note.isFavorite }),
      })
      const updatedNote = await response.json()
      setNotes(notes.map(n => n.id === id ? updatedNote : n))
    } catch (error) {
      console.error('Error toggling favorite:', error)
    }
  }

  const handleEditNote = (note) => {
    setEditingNote(note)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleNewNote = () => {
    setEditingNote(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSearchFocus = () => {
    const searchInput = document.querySelector('input[placeholder="Search notes..."]')
    if (searchInput) {
      searchInput.focus()
    }
  }

  return (
    <div className={`min-h-screen transition-all duration-500 ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50'}`}>
      <div className={`max-w-7xl mx-auto px-4 py-10 ${darkMode ? 'text-white' : ''}`}>
        {/* Header */}
        <div className="flex justify-between items-center mb-10 animate-fade-in-up">
          <div>
            <h1 className={`text-5xl font-black text-gradient mb-2 ${darkMode ? 'text-white' : ''}`}>
              📝 NoteMaster
            </h1>
            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Your advanced note-taking companion
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setShowStats(!showStats)}
              className={`px-4 py-2 rounded-lg font-semibold transition ${
                darkMode
                  ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  : 'bg-white text-gray-800 hover:bg-gray-100'
              }`}
            >
              {showStats ? '📊 Hide Stats' : '📊 Show Stats'}
            </button>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`px-4 py-2 rounded-lg font-semibold transition transform hover:scale-105 ${
                darkMode
                  ? 'btn-gradient text-white'
                  : 'bg-gray-800 text-white hover:bg-gray-700'
              }`}
            >
              {darkMode ? '☀️ Light' : '🌙 Dark'}
            </button>
          </div>
        </div>

        {/* Stats Dashboard */}
        {showStats && (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-10 animate-fade-in-up">
            {[
              { icon: '📝', label: 'Total', value: stats.total, color: 'blue' },
              { icon: '📌', label: 'Pinned', value: stats.pinned, color: 'yellow' },
              { icon: '⭐', label: 'Favorites', value: stats.favorites, color: 'gold' },
              { icon: '🔴', label: 'High Priority', value: stats.highPriority, color: 'red' },
              { icon: '✅', label: 'With Tasks', value: stats.withChecklists, color: 'green' }
            ].map((stat, idx) => (
              <div
                key={idx}
                className={`${stat.color === 'blue' ? 'gradient-primary' : stat.color === 'yellow' ? 'gradient-warning' : stat.color === 'gold' ? 'bg-yellow-500' : stat.color === 'green' ? 'gradient-success' : 'gradient-danger'} text-white rounded-xl p-4 shadow-glow-md transform hover:scale-105 transition`}
              >
                <div className="text-2xl mb-2">{stat.icon}</div>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-xs text-gray-100">{stat.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Form */}
          <div className="lg:col-span-1">
            <div className={`${darkMode ? 'glass-morphism-dark' : 'glass-morphism'} rounded-2xl shadow-glow-lg p-8 sticky top-10`}>
              <NoteForm 
                onAddNote={handleAddNote}
                editingNote={editingNote}
                onCancelEdit={() => setEditingNote(null)}
              />
            </div>
          </div>

          {/* Right Column - Notes */}
          <div className="lg:col-span-2 space-y-6">
            {/* Search Bar */}
            <SearchBar
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              allTags={getAllTags()}
              selectedTag={selectedTag}
              onTagChange={setSelectedTag}
            />

            {/* Advanced Search */}
            <AdvancedSearch
              onFilter={setAdvancedFilters}
              isDark={darkMode}
            />

            {/* Category Filter */}
            {getAllCategories().length > 0 && (
              <div className={`${darkMode ? 'glass-morphism-dark' : 'glass-morphism'} rounded-2xl shadow-glow-md p-5 animate-fade-in-up`}>
                <label className={`block text-sm font-bold mb-3 ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                  📂 Filter by Category
                </label>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setFilterCategory(null)}
                    className={`px-4 py-2 rounded-full text-sm font-semibold transition transform hover:scale-105 flex items-center gap-1 ${
                      filterCategory === null
                        ? 'btn-gradient text-white shadow-glow-md'
                        : `${darkMode ? 'bg-gray-700 text-gray-200 hover:bg-gray-600' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`
                    }`}
                  >
                    ✓ All
                  </button>
                  {getAllCategories().map(cat => (
                    <button
                      key={cat}
                      onClick={() => setFilterCategory(cat)}
                      className={`px-4 py-2 rounded-full text-sm font-semibold transition transform hover:scale-105 flex items-center gap-1 ${
                        filterCategory === cat
                          ? 'btn-gradient text-white shadow-glow-md'
                          : `${darkMode ? 'bg-gray-700 text-gray-200 hover:bg-gray-600' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`
                      }`}
                    >
                      <span>{getCategoryIcon(cat)}</span>
                      <span className="capitalize">{cat}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Notes Grid */}
            {loading ? (
              <div className={`text-center text-xl font-semibold py-20 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                ⏳ Loading your notes...
              </div>
            ) : filteredNotes.length === 0 ? (
              <div className={`text-center text-xl font-semibold py-20 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                {notes.length === 0 
                  ? '🎉 Ready to write? Create your first note!' 
                  : '🔍 No notes match your search.'}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredNotes.map(note => (
                  <NoteCard 
                    key={note.id} 
                    note={note}
                    onDelete={handleDeleteNote}
                    onEdit={handleEditNote}
                    onPin={handlePinNote}
                    onToggleFavorite={handleToggleFavorite}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Chat Bot */}
      <ChatBot notes={notes} />

      {/* Quick Note Widget */}
      <QuickNote onQuickNote={handleAddNote} isDark={darkMode} />

      {/* Keyboard Shortcuts */}
      <KeyboardShortcuts
        onNewNote={handleNewNote}
        onSearch={handleSearchFocus}
        isDark={darkMode}
      />
    </div>
  )
}

export default App
