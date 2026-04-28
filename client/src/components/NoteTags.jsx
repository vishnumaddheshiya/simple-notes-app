import { useState } from 'react'

export default function NoteTags({ tags = [], onTagsChange, isDark }) {
  const [inputValue, setInputValue] = useState('')
  const [suggestions, setSuggestions] = useState([])

  const addTag = () => {
    if (inputValue.trim() && !tags.includes(inputValue.trim())) {
      onTagsChange([...tags, inputValue.trim()])
      setInputValue('')
      setSuggestions([])
    }
  }

  const removeTag = (tagToRemove) => {
    onTagsChange(tags.filter(t => t !== tagToRemove))
  }

  const handleInputChange = (value) => {
    setInputValue(value)
    if (value.length > 0) {
      const possibleSuggestions = [
        'urgent', 'important', 'todo', 'bug', 'feature',
        'documentation', 'review', 'blocked', 'completed', 'meeting'
      ].filter(s => s.includes(value.toLowerCase()) && !tags.includes(s))
      setSuggestions(possibleSuggestions.slice(0, 3))
    } else {
      setSuggestions([])
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => handleInputChange(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addTag()}
          placeholder="Add tag (press Enter)..."
          className={`flex-1 px-3 py-2 rounded border-2 ${isDark ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-300'}`}
        />
        <button
          onClick={addTag}
          className="btn-gradient text-white px-3 py-2 rounded font-semibold hover:shadow-glow-sm transition"
        >
          ➕
        </button>
      </div>

      {/* Suggestions */}
      {suggestions.length > 0 && (
        <div className="flex gap-1 flex-wrap">
          {suggestions.map(suggestion => (
            <button
              key={suggestion}
              onClick={() => {
                onTagsChange([...tags, suggestion])
                setInputValue('')
                setSuggestions([])
              }}
              className={`text-xs px-2 py-1 rounded border-2 ${isDark ? 'bg-gray-700 border-gray-600 hover:bg-gray-600' : 'bg-gray-100 border-gray-300 hover:bg-gray-200'}`}
            >
              + {suggestion}
            </button>
          ))}
        </div>
      )}

      {/* Current Tags */}
      <div className="flex gap-1 flex-wrap">
        {tags.map(tag => (
          <span
            key={tag}
            className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${
              isDark ? 'bg-blue-700 text-white' : 'bg-blue-200 text-blue-700'
            }`}
          >
            #{tag}
            <button
              onClick={() => removeTag(tag)}
              className="hover:opacity-70 transition"
            >
              ✕
            </button>
          </span>
        ))}
      </div>
    </div>
  )
}
