export default function SearchBar({ searchTerm, onSearchChange, allTags, selectedTag, onTagChange }) {
  return (
    <div className="glass-morphism rounded-2xl shadow-glow-md p-6 mb-8 space-y-5 animate-fade-in-up">
      {/* Search Input */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 text-xl">
          🔍
        </div>
        <input
          type="text"
          placeholder="Search notes by title or content..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-12 pr-4 py-3 bg-white rounded-lg border-2 border-gray-200 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition input-focus text-gray-700 font-medium"
        />
      </div>
      
      {/* Tag Filter */}
      {allTags.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-gray-700 font-semibold text-sm">🏷️ Filter by Tags</span>
            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-medium">
              {allTags.length} available
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => onTagChange(null)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition transform hover:scale-105 ${
                selectedTag === null
                  ? 'btn-gradient text-white shadow-glow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              ✓ All Tags
            </button>
            {allTags.map(tag => (
              <button
                key={tag}
                onClick={() => onTagChange(tag)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition transform hover:scale-105 ${
                  selectedTag === tag
                    ? 'btn-gradient text-white shadow-glow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                #{tag}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Active Filters Display */}
      {searchTerm && (
        <div className="flex items-center gap-2 text-sm text-gray-600 p-3 bg-blue-50 rounded-lg border border-blue-200">
          <span>🎯 Searching for:</span>
          <span className="font-semibold text-blue-700">"{searchTerm}"</span>
        </div>
      )}
    </div>
  )
}
