export default function ExportNotes({ notes }) {
  const exportAsJSON = () => {
    const dataStr = JSON.stringify(notes, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `notes-backup-${new Date().getTime()}.json`
    link.click()
  }

  const exportAsCSV = () => {
    const headers = ['Title', 'Category', 'Priority', 'Tags', 'Created', 'Due Date']
    const rows = notes.map(note => [
      `"${note.title.replace(/"/g, '""')}"`,
      note.category,
      note.priority || 'medium',
      note.tags?.join(';') || '',
      new Date(note.createdAt).toLocaleDateString(),
      note.dueDate ? new Date(note.dueDate).toLocaleDateString() : ''
    ])

    const csv = [headers, ...rows].map(row => row.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `notes-${new Date().getTime()}.csv`
    link.click()
  }

  const exportAsMarkdown = () => {
    const markdown = notes.map(note => {
      return `# ${note.title}\n\n**Category:** ${note.category}\n**Priority:** ${note.priority || 'Medium'}\n**Tags:** ${note.tags?.join(', ') || 'None'}\n**Created:** ${new Date(note.createdAt).toLocaleDateString()}\n\n${note.content}\n\n---\n\n`
    }).join('')

    const blob = new Blob([markdown], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `notes-${new Date().getTime()}.md`
    link.click()
  }

  const exportAsPlainText = () => {
    const text = notes.map(note => {
      return `${note.title}\n${'='.repeat(note.title.length)}\n\n${note.content}\n\n`
    }).join('\n')

    const blob = new Blob([text], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `notes-${new Date().getTime()}.txt`
    link.click()
  }

  return (
    <div className="space-y-3">
      <p className="text-sm text-gray-600 font-semibold">📤 Export Options</p>
      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={exportAsJSON}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition font-semibold text-sm"
          title="Export all notes as JSON backup"
        >
          📦 JSON
        </button>
        <button
          onClick={exportAsCSV}
          className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition font-semibold text-sm"
          title="Export to CSV for spreadsheets"
        >
          📊 CSV
        </button>
        <button
          onClick={exportAsMarkdown}
          className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition font-semibold text-sm"
          title="Export as Markdown"
        >
          📝 Markdown
        </button>
        <button
          onClick={exportAsPlainText}
          className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition font-semibold text-sm"
          title="Export as plain text"
        >
          📄 Text
        </button>
      </div>
    </div>
  )
}
