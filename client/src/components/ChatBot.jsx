import { useState } from 'react'

export default function ChatBot({ notes, onSuggestNote }) {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { type: 'bot', text: 'Hi! 👋 I\'m your Note Assistant. I can help you organize your notes, find important ones, or suggest what to write about. How can I help?' }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSend = async (e) => {
    e.preventDefault()
    if (!input.trim()) return

    const userMessage = input.trim()
    setInput('')
    setMessages(prev => [...prev, { type: 'user', text: userMessage }])
    setLoading(true)

    // Simulate bot response with intelligent suggestions
    setTimeout(() => {
      let botResponse = getBotResponse(userMessage, notes)
      setMessages(prev => [...prev, { type: 'bot', text: botResponse }])
      setLoading(false)
    }, 500)
  }

  const getBotResponse = (query, notes) => {
    const lowerQuery = query.toLowerCase()

    // Help with organization
    if (lowerQuery.includes('organize') || lowerQuery.includes('organize')) {
      return "📚 Here's how to organize your notes better:\n\n✅ Use Categories: Work, Personal, Ideas, Todo, Important\n✅ Add Tags: Group related notes with tags\n✅ Use Colors: Visual categorization\n✅ Pin Important: Keep urgent notes at the top\n\nTry creating notes with consistent tags!"
    }

    // Search help
    if (lowerQuery.includes('search') || lowerQuery.includes('find')) {
      return `🔍 I found ${notes.length} notes in your collection. Use the search bar to:\n\n• Search by title or content\n• Filter by tags\n• View pinned notes first\n\nTry searching for a keyword from your notes!`
    }

    // Statistics
    if (lowerQuery.includes('statistics') || lowerQuery.includes('stats') || lowerQuery.includes('how many')) {
      const totalNotes = notes.length
      const pinnedNotes = notes.filter(n => n.isPinned).length
      const categories = new Set(notes.map(n => n.category))
      const tags = new Set()
      notes.forEach(n => n.tags?.forEach(t => tags.add(t)))

      return `📊 Your Note Statistics:\n\n📝 Total Notes: ${totalNotes}\n📌 Pinned Notes: ${pinnedNotes}\n📂 Categories: ${categories.size}\n🏷️ Tags: ${tags.size}\n\nKeep up the organization!`
    }

    // Create note suggestion
    if (lowerQuery.includes('what should i write') || lowerQuery.includes('write about')) {
      const suggestions = [
        "💡 How about documenting today's learnings?",
        "📅 Write a plan for tomorrow",
        "🎯 Set goals for this week",
        "💭 Capture your creative ideas",
        "📋 Create a checklist for your tasks"
      ]
      return suggestions[Math.floor(Math.random() * suggestions.length)]
    }

    // Tips
    if (lowerQuery.includes('tip') || lowerQuery.includes('advice') || lowerQuery.includes('help')) {
      const tips = [
        "💡 Tip: Use specific tags to group similar notes\n🏷️ Examples: 'project', 'urgent', 'meeting'",
        "💡 Tip: Color-code your notes by priority\n🎨 Different colors = different importance levels",
        "💡 Tip: Pin important notes to find them quickly\n📌 They'll appear at the top of your list",
        "💡 Tip: Use clear titles so you can find notes easily\n🔍 'Q1 Marketing Strategy' is better than 'ideas'"
      ]
      return tips[Math.floor(Math.random() * tips.length)]
    }

    // Default response
    return "🤖 I can help you with:\n\n• 📚 Organize your notes\n• 🔍 Search & find notes\n• 📊 View statistics\n• 💡 Get writing suggestions\n• 💭 Tips for better note-taking\n\nWhat would you like help with?"
  }

  return (
    <>
      {/* Floating Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 btn-gradient text-white rounded-full shadow-glow-lg flex items-center justify-center text-2xl transition transform hover:scale-110 z-40 animate-bounce-subtle"
        title="Chat Assistant"
      >
        💬
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 bg-white rounded-2xl shadow-2xl flex flex-col max-h-screen sm:max-h-96 z-50 border border-gray-200 overflow-hidden animate-slide-in-right">
          {/* Header */}
          <div className="gradient-primary text-white p-5 rounded-t-2xl flex justify-between items-center shadow-lg">
            <div>
              <h3 className="font-bold text-lg">🤖 Note Assistant</h3>
              <p className="text-xs text-blue-100">Always here to help</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-xl hover:bg-blue-600 w-8 h-8 flex items-center justify-center rounded-full transition transform hover:scale-110"
            >
              ✕
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-blue-50 to-white">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in-up`}
              >
                <div
                  className={`max-w-xs px-4 py-3 rounded-2xl whitespace-pre-wrap text-sm font-medium ${
                    msg.type === 'user'
                      ? 'btn-gradient text-white rounded-br-none shadow-md'
                      : 'bg-gray-200 text-gray-800 rounded-bl-none shadow-md'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start animate-fade-in-up">
                <div className="bg-gray-200 text-gray-800 px-4 py-3 rounded-2xl rounded-bl-none shadow-md">
                  <div className="flex gap-1">
                    <span className="animate-bounce">●</span>
                    <span className="animate-bounce" style={{ animationDelay: '0.1s' }}>●</span>
                    <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>●</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <form onSubmit={handleSend} className="border-t border-gray-200 p-4 bg-white flex gap-2 rounded-b-2xl">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything..."
              className="flex-1 px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition input-focus text-sm font-medium"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="btn-gradient disabled:opacity-50 text-white px-4 py-2 rounded-lg transition text-sm font-bold transform hover:scale-105"
            >
              ↗️
            </button>
          </form>
        </div>
      )}
    </>
  )
}
