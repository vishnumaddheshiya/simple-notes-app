import { useState } from 'react'

export default function RichTextEditor({ content, onChange }) {
  const [format, setFormat] = useState({
    bold: false,
    italic: false,
    underline: false,
    code: false,
    list: false
  })

  const applyFormat = (type) => {
    const textarea = document.getElementById('editor-textarea')
    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const selectedText = content.substring(start, end)
    
    let formatted = selectedText
    switch(type) {
      case 'bold':
        formatted = `**${selectedText}**`
        break
      case 'italic':
        formatted = `_${selectedText}_`
        break
      case 'underline':
        formatted = `<u>${selectedText}</u>`
        break
      case 'code':
        formatted = `\`${selectedText}\``
        break
      case 'list':
        formatted = `• ${selectedText}`
        break
      default:
        break
    }
    
    const newContent = content.substring(0, start) + formatted + content.substring(end)
    onChange(newContent)
  }

  const renderFormattedText = (text) => {
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/_(.*?)_/g, '<em>$1</em>')
      .replace(/<u>(.*?)<\/u>/g, '<u>$1</u>')
      .replace(/`(.*?)`/g, '<code>$1</code>')
  }

  return (
    <div className="space-y-3">
      {/* Toolbar */}
      <div className="flex gap-2 p-2 bg-gray-100 rounded-lg flex-wrap">
        <button
          type="button"
          onClick={() => applyFormat('bold')}
          title="Bold (Ctrl+B)"
          className="px-3 py-1 bg-white hover:bg-gray-200 rounded font-bold transition"
        >
          <strong>B</strong>
        </button>
        <button
          type="button"
          onClick={() => applyFormat('italic')}
          title="Italic (Ctrl+I)"
          className="px-3 py-1 bg-white hover:bg-gray-200 rounded italic transition"
        >
          <em>I</em>
        </button>
        <button
          type="button"
          onClick={() => applyFormat('underline')}
          title="Underline (Ctrl+U)"
          className="px-3 py-1 bg-white hover:bg-gray-200 rounded underline transition"
        >
          U
        </button>
        <div className="w-px bg-gray-300"></div>
        <button
          type="button"
          onClick={() => applyFormat('code')}
          title="Code"
          className="px-3 py-1 bg-white hover:bg-gray-200 rounded font-mono text-sm transition"
        >
          {'</>'}
        </button>
        <button
          type="button"
          onClick={() => applyFormat('list')}
          title="List"
          className="px-3 py-1 bg-white hover:bg-gray-200 rounded transition"
        >
          ☰
        </button>
      </div>

      {/* Editor */}
      <textarea
        id="editor-textarea"
        value={content}
        onChange={(e) => onChange(e.target.value)}
        rows="6"
        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition input-focus resize-none font-medium"
        placeholder="Write your note... Use **bold**, _italic_, `code`"
      />

      {/* Preview */}
      <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
        <p className="text-xs text-gray-600 font-semibold mb-2">👁️ Preview:</p>
        <div 
          className="text-sm leading-relaxed text-gray-700 prose prose-sm max-w-none"
          dangerouslySetInnerHTML={{ __html: renderFormattedText(content) }}
        />
      </div>
    </div>
  )
}
