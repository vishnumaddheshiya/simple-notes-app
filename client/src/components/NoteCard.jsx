export default function NoteCard({ note, onDelete, onEdit, onPin, onToggleFavorite }) {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const colorConfig = {
    blue: { bg: 'bg-blue-50', border: 'border-blue-300', text: 'text-blue-600', accent: 'bg-blue-100' },
    red: { bg: 'bg-red-50', border: 'border-red-300', text: 'text-red-600', accent: 'bg-red-100' },
    green: { bg: 'bg-green-50', border: 'border-green-300', text: 'text-green-600', accent: 'bg-green-100' },
    yellow: { bg: 'bg-yellow-50', border: 'border-yellow-300', text: 'text-yellow-600', accent: 'bg-yellow-100' },
    purple: { bg: 'bg-purple-50', border: 'border-purple-300', text: 'text-purple-600', accent: 'bg-purple-100' },
    pink: { bg: 'bg-pink-50', border: 'border-pink-300', text: 'text-pink-600', accent: 'bg-pink-100' }
  }

  const priorityStyles = {
    high: { bg: 'bg-red-100', text: 'text-red-700', emoji: '🔴' },
    medium: { bg: 'bg-yellow-100', text: 'text-yellow-700', emoji: '🟡' },
    low: { bg: 'bg-green-100', text: 'text-green-700', emoji: '🟢' }
  }

  const colors = colorConfig[note.color] || colorConfig.blue
  const priority = note.priority || 'medium'

  const getDaysUntilDue = (dateString) => {
    if (!dateString) return null
    const today = new Date()
    const dueDate = new Date(dateString)
    const diff = Math.ceil((dueDate - today) / (1000 * 60 * 60 * 24))
    return diff
  }

  const daysLeft = getDaysUntilDue(note.dueDate)
  const isOverdue = daysLeft !== null && daysLeft < 0
  const isDueSoon = daysLeft !== null && daysLeft >= 0 && daysLeft <= 3

  const checklistProgress = note.checklist 
    ? `${note.checklist.filter(item => item.completed).length}/${note.checklist.length}`
    : null

  return (
    <div className={`group hover-lift card-advanced border-2 rounded-2xl p-6 transform transition-all duration-300 ${colors.bg} ${colors.border} animate-fade-in-up relative`}>
      {/* Priority Badge */}
      {note.priority && (
        <div className="absolute top-4 left-4">
          <span className={`inline-block px-3 py-1 ${priorityStyles[priority].bg} ${priorityStyles[priority].text} text-xs font-bold rounded-full`}>
            {priorityStyles[priority].emoji} {priority.toUpperCase()}
          </span>
        </div>
      )}

      {/* Top Right Icons */}
      <div className="absolute top-4 right-4 flex gap-2">
        {note.isFavorite && <span className="text-xl animate-pulse" title="Favorite">⭐</span>}
        {note.isPrivate && <span className="text-lg" title="Private">🔒</span>}
      </div>

      {/* Card Header */}
      <div className="flex justify-between items-start mb-4 gap-3 pt-8">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="text-lg font-bold text-gray-800 break-words leading-tight">{note.title}</h2>
            {note.isPinned && (
              <span className="text-lg animate-bounce-subtle">📌</span>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 opacity-100 sm:group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onToggleFavorite && onToggleFavorite(note.id)}
            className={`w-10 h-10 rounded-lg flex items-center justify-center text-lg transition transform hover:scale-110 ${
              note.isFavorite
                ? 'bg-yellow-300 text-yellow-700'
                : 'bg-gray-200 text-gray-600 hover:bg-yellow-100'
            }`}
            title={note.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            {note.isFavorite ? '⭐' : '☆'}
          </button>
          <button
            onClick={() => onPin(note.id, !note.isPinned)}
            className={`w-10 h-10 rounded-lg flex items-center justify-center text-lg transition transform hover:scale-110 ${
              note.isPinned
                ? 'bg-yellow-200 text-yellow-700'
                : 'bg-gray-200 text-gray-600 hover:bg-yellow-100'
            }`}
            title={note.isPinned ? 'Unpin' : 'Pin'}
          >
            📌
          </button>
          <button
            onClick={() => onEdit(note)}
            className="w-10 h-10 rounded-lg bg-blue-200 text-blue-700 flex items-center justify-center text-lg transition transform hover:scale-110 hover:bg-blue-300"
            title="Edit"
          >
            ✏️
          </button>
          <button
            onClick={() => onDelete(note.id)}
            className="w-10 h-10 rounded-lg bg-red-200 text-red-700 flex items-center justify-center text-lg transition transform hover:scale-110 hover:bg-red-300"
            title="Delete"
          >
            🗑️
          </button>
        </div>
      </div>

      {/* Category Badge */}
      {note.category && (
        <div className="mb-3">
          <span className={`inline-block px-3 py-1 ${colors.accent} ${colors.text} text-xs font-bold rounded-full`}>
            📂 {note.category.charAt(0).toUpperCase() + note.category.slice(1)}
          </span>
        </div>
      )}

      {/* Content */}
      <p className="text-gray-700 mb-4 line-clamp-3 leading-relaxed">{note.content}</p>

      {/* Tags */}
      {note.tags && note.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {note.tags.map(tag => (
            <span key={tag} className={`${colors.accent} ${colors.text} text-xs px-3 py-1 rounded-full font-semibold flex items-center gap-1`}>
              <span>#</span>{tag}
            </span>
          ))}
        </div>
      )}

      {/* Due Date & Checklist Status */}
      <div className="space-y-2 mb-4">
        {note.dueDate && (
          <div className={`p-2 rounded-lg flex items-center gap-2 ${
            isOverdue ? 'bg-red-100' : isDueSoon ? 'bg-orange-100' : 'bg-blue-100'
          }`}>
            <span className="text-sm">📅</span>
            <span className={`text-sm font-semibold ${
              isOverdue ? 'text-red-700' : isDueSoon ? 'text-orange-700' : 'text-blue-700'
            }`}>
              {new Date(note.dueDate).toLocaleDateString()}
              {daysLeft !== null && daysLeft >= 0 && ` (${daysLeft}d left)`}
              {daysLeft !== null && daysLeft < 0 && ` (Overdue)`}
            </span>
          </div>
        )}

        {checklistProgress && (
          <div className="p-2 bg-green-100 rounded-lg flex items-center gap-2">
            <span className="text-sm">✅</span>
            <span className="text-sm font-semibold text-green-700">
              {checklistProgress} tasks completed
            </span>
          </div>
        )}
      </div>

      {/* Footer - Timestamp */}
      <div className="flex items-center justify-between pt-3 border-t border-gray-300 border-opacity-50">
        <span className="text-xs text-gray-500">⏱️ {formatDate(note.updatedAt || note.createdAt)}</span>
        <span className="text-xs font-semibold text-gray-400">
          {new Date(note.updatedAt || note.createdAt).toLocaleDateString('en-US', { weekday: 'short' })}
        </span>
      </div>
    </div>
  )
}
