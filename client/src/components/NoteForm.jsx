import { useState } from 'react'
import RichTextEditor from './RichTextEditor'
import ChecklistEditor from './ChecklistEditor'
import TemplateSelector from './TemplateSelector'

export default function NoteForm({ onAddNote, editingNote, onCancelEdit }) {
  const [title, setTitle] = useState(editingNote?.title || '')
  const [content, setContent] = useState(editingNote?.content || '')
  const [tags, setTags] = useState(editingNote?.tags?.join(', ') || '')
  const [color, setColor] = useState(editingNote?.color || 'blue')
  const [dueDate, setDueDate] = useState(editingNote?.dueDate?.split('T')[0] || '')
  const [category, setCategory] = useState(editingNote?.category || 'general')
  const [priority, setPriority] = useState(editingNote?.priority || 'medium')
  const [checklist, setChecklist] = useState(editingNote?.checklist || [])
  const [isPrivate, setIsPrivate] = useState(editingNote?.isPrivate || false)
  const [activeTab, setActiveTab] = useState('basic')
  const [showRichEditor, setShowRichEditor] = useState(editingNote?.richText || false)

  const colors = ['blue', 'red', 'green', 'yellow', 'purple', 'pink']
  const categories = ['general', 'work', 'personal', 'ideas', 'todo', 'important']
  const priorities = ['low', 'medium', 'high']

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (title.trim() === '' || content.trim() === '') {
      alert('Please fill in both title and content')
      return
    }

    const tagArray = tags
      .split(',')
      .map(tag => tag.trim())
      .filter(tag => tag !== '')

    const noteData = {
      title: title.trim(),
      content: content.trim(),
      tags: tagArray,
      color,
      category,
      priority,
      dueDate: dueDate ? new Date(dueDate).toISOString() : null,
      checklist,
      richText: showRichEditor,
      isPrivate
    }

    onAddNote(noteData)

    setTitle('')
    setContent('')
    setTags('')
    setColor('blue')
    setDueDate('')
    setCategory('general')
    setPriority('medium')
    setChecklist([])
    setIsPrivate(false)
    setShowRichEditor(false)
    setActiveTab('basic')
  }

  const colorPresets = {
    blue: '#3b82f6',
    red: '#ef4444',
    green: '#22c55e',
    yellow: '#eab308',
    purple: '#a855f7',
    pink: '#ec4899'
  }

  const handleSelectTemplate = (template) => {
    setTitle(template.title.replace('[Date]', new Date().toLocaleDateString()))
    setContent(template.content)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in-up">
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-bold text-gradient">
          {editingNote ? '✏️ Edit Note' : '✨ Create New Note'}
        </h3>
        {editingNote && (
          <span className="text-xs badge-warning">Editing</span>
        )}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 bg-gray-100 p-1 rounded-lg overflow-x-auto">
        {['basic', 'details', 'style', 'options'].map(tab => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`flex-1 px-3 py-2 rounded-md font-semibold transition whitespace-nowrap text-sm ${
              activeTab === tab
                ? 'btn-gradient text-white'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            {tab === 'basic' && '📝 Basic'}
            {tab === 'details' && '📋 Details'}
            {tab === 'style' && '🎨 Style'}
            {tab === 'options' && '⚙️ More'}
          </button>
        ))}
      </div>

      {/* Basic Tab */}
      {activeTab === 'basic' && (
        <div className="space-y-4 animate-fade-in-up">
          <TemplateSelector onSelectTemplate={handleSelectTemplate} />

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">📌 Title</label>
            <input
              type="text"
              placeholder="Enter note title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition input-focus font-medium"
            />
          </div>
          
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-semibold text-gray-700">📄 Content</label>
              <button
                type="button"
                onClick={() => setShowRichEditor(!showRichEditor)}
                className={`text-xs px-2 py-1 rounded ${showRichEditor ? 'btn-gradient text-white' : 'bg-gray-200 text-gray-700'}`}
              >
                {showRichEditor ? '✏️ Rich' : '📝 Plain'}
              </button>
            </div>
            {showRichEditor ? (
              <RichTextEditor content={content} onChange={setContent} />
            ) : (
              <textarea
                placeholder="Write your note content here..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows="6"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition input-focus resize-none font-medium"
              ></textarea>
            )}
          </div>
        </div>
      )}

      {/* Details Tab */}
      {activeTab === 'details' && (
        <div className="space-y-4 animate-fade-in-up">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">📂 Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition input-focus font-medium"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">🎯 Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition input-focus font-medium"
              >
                {priorities.map(p => (
                  <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">📅 Due Date</label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition input-focus font-medium"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">🔒 Privacy</label>
              <label className="flex items-center gap-2 px-4 py-3 border-2 border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition">
                <input
                  type="checkbox"
                  checked={isPrivate}
                  onChange={(e) => setIsPrivate(e.target.checked)}
                  className="w-4 h-4"
                />
                <span className="font-medium">Private Note</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">🏷️ Tags</label>
            <input
              type="text"
              placeholder="work, personal, urgent (comma separated)"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition input-focus font-medium"
            />
          </div>

          <ChecklistEditor checklist={checklist} onChange={setChecklist} />
        </div>
      )}

      {/* Style Tab */}
      {activeTab === 'style' && (
        <div className="space-y-4 animate-fade-in-up">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">🎨 Note Color</label>
            <div className="grid grid-cols-6 gap-3">
              {colors.map(c => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  className={`w-full aspect-square rounded-xl transition transform hover:scale-110 border-4 ${
                    color === c ? 'border-gray-800 scale-110' : 'border-transparent'
                  }`}
                  style={{ backgroundColor: colorPresets[c] }}
                  title={c}
                />
              ))}
            </div>
          </div>

          <div className={`p-4 rounded-xl border-2 ${
            color === 'blue' ? 'bg-blue-50 border-blue-300' :
            color === 'red' ? 'bg-red-50 border-red-300' :
            color === 'green' ? 'bg-green-50 border-green-300' :
            color === 'yellow' ? 'bg-yellow-50 border-yellow-300' :
            color === 'purple' ? 'bg-purple-50 border-purple-300' :
            'bg-pink-50 border-pink-300'
          }`}>
            <p className="text-sm text-gray-600 font-semibold">👁️ Preview: Your note will look like this</p>
          </div>
        </div>
      )}

      {/* Options Tab */}
      {activeTab === 'options' && (
        <div className="space-y-4 animate-fade-in-up">
          <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-200 space-y-2">
            <p className="font-semibold text-gray-700">⌨️ Keyboard Shortcuts</p>
            <div className="text-sm text-gray-600 space-y-1">
              <p><kbd className="bg-white px-2 py-1 rounded">Ctrl+Enter</kbd> - Submit</p>
              <p><kbd className="bg-white px-2 py-1 rounded">Ctrl+B</kbd> - Bold (Rich Editor)</p>
              <p><kbd className="bg-white px-2 py-1 rounded">Ctrl+I</kbd> - Italic (Rich Editor)</p>
              <p><kbd className="bg-white px-2 py-1 rounded">Tab</kbd> - Navigate fields</p>
            </div>
          </div>

          <div className="bg-green-50 p-4 rounded-lg border-2 border-green-200">
            <p className="font-semibold text-gray-700 mb-2">💡 Tips</p>
            <ul className="text-sm text-gray-600 space-y-1 list-disc pl-5">
              <li>Use templates to save time creating common note types</li>
              <li>Add checklists to track tasks within notes</li>
              <li>Mark private notes for sensitive information</li>
              <li>Use rich text editor for formatted content</li>
              <li>Set priority levels to focus on important items</li>
            </ul>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-3 pt-4">
        <button
          type="submit"
          className="flex-1 btn-gradient text-white font-bold py-3 rounded-lg hover:shadow-glow-md transition transform hover:scale-105"
        >
          {editingNote ? '✅ Update Note' : '➕ Add Note'}
        </button>
        {editingNote && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="flex-1 bg-gray-400 hover:bg-gray-500 text-white font-bold py-3 rounded-lg transition transform hover:scale-105"
          >
            ❌ Cancel
          </button>
        )}
      </div>
    </form>
  )
}
