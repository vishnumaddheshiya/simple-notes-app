import { useState } from 'react'

export default function ChecklistEditor({ checklist, onChange }) {
  const [newItem, setNewItem] = useState('')

  const addItem = () => {
    if (newItem.trim()) {
      onChange([...checklist, { id: Date.now(), text: newItem, completed: false }])
      setNewItem('')
    }
  }

  const toggleItem = (id) => {
    onChange(checklist.map(item =>
      item.id === id ? { ...item, completed: !item.completed } : item
    ))
  }

  const removeItem = (id) => {
    onChange(checklist.filter(item => item.id !== id))
  }

  const completedCount = checklist.filter(item => item.completed).length
  const totalCount = checklist.length

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="block text-sm font-bold text-gray-700">✅ Checklist Items</label>
        {totalCount > 0 && (
          <span className="text-xs badge-primary">{completedCount}/{totalCount}</span>
        )}
      </div>

      {/* Add Item */}
      <div className="flex gap-2">
        <input
          type="text"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addItem()}
          placeholder="Add a checklist item..."
          className="flex-1 px-3 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
        />
        <button
          type="button"
          onClick={addItem}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition font-semibold"
        >
          Add
        </button>
      </div>

      {/* Items List */}
      {checklist.length > 0 && (
        <div className="space-y-2 p-3 bg-gray-50 rounded-lg border border-gray-200">
          {checklist.map(item => (
            <div key={item.id} className="flex items-center gap-2 p-2 bg-white rounded hover:bg-gray-100 transition">
              <input
                type="checkbox"
                checked={item.completed}
                onChange={() => toggleItem(item.id)}
                className="w-4 h-4 cursor-pointer"
              />
              <span className={`flex-1 text-sm ${item.completed ? 'line-through text-gray-400' : 'text-gray-700'}`}>
                {item.text}
              </span>
              <button
                type="button"
                onClick={() => removeItem(item.id)}
                className="text-red-500 hover:text-red-700 text-sm font-semibold"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
