import express from 'express'
import cors from 'cors'
import { v4 as uuidv4 } from 'uuid'

const app = express()
const PORT = 3000

// Middleware
app.use(cors())
app.use(express.json())

// In-memory storage for notes
let notes = [
  {
    id: uuidv4(),
    title: 'Welcome',
    content: 'Welcome to the Super Notes App! Create your first note to get started.',
    tags: ['welcome'],
    isPinned: true,
    isFavorite: false,
    priority: 'medium',
    color: 'blue',
    category: 'general',
    dueDate: null,
    checklist: [],
    richText: false,
    template: null,
    isPrivate: false,
    history: [],
    collection: null,
    createdAt: new Date(),
    updatedAt: new Date()
  }
]

// GET all notes with optional search and filter
app.get('/notes', (req, res) => {
  let filtered = [...notes]
  
  // Search by title or content
  if (req.query.search) {
    const searchTerm = req.query.search.toLowerCase()
    filtered = filtered.filter(note => 
      note.title.toLowerCase().includes(searchTerm) ||
      note.content.toLowerCase().includes(searchTerm)
    )
  }
  
  // Filter by tag
  if (req.query.tag) {
    filtered = filtered.filter(note => note.tags.includes(req.query.tag))
  }
  
  // Sort: pinned first, then by date
  filtered.sort((a, b) => {
    if (a.isPinned !== b.isPinned) return b.isPinned - a.isPinned
    return new Date(b.updatedAt) - new Date(a.updatedAt)
  })
  
  res.json(filtered)
})

// GET note by id
app.get('/notes/:id', (req, res) => {
  const note = notes.find(n => n.id === req.params.id)
  if (!note) {
    return res.status(404).json({ message: 'Note not found' })
  }
  res.json(note)
})

// POST create new note
app.post('/notes', (req, res) => {
  const { title, content, tags = [], color = 'blue', category = 'general', dueDate = null, priority = 'medium', checklist = [], template = null, isPrivate = false } = req.body

  if (!title || !content) {
    return res.status(400).json({ message: 'Title and content are required' })
  }

  const newNote = {
    id: uuidv4(),
    title,
    content,
    tags: tags || [],
    isPinned: false,
    isFavorite: false,
    priority,
    color,
    category,
    dueDate,
    checklist,
    richText: false,
    template,
    isPrivate,
    history: [],
    collection: null,
    createdAt: new Date(),
    updatedAt: new Date()
  }

  notes.push(newNote)
  res.status(201).json(newNote)
})

// PUT update note
app.put('/notes/:id', (req, res) => {
  const note = notes.find(n => n.id === req.params.id)
  
  if (!note) {
    return res.status(404).json({ message: 'Note not found' })
  }

  const { title, content, tags, isPinned, isFavorite, color, category, dueDate, priority, checklist, isPrivate, collection } = req.body

  // Add to history before updating
  if (req.body.content !== undefined && req.body.content !== note.content) {
    if (!note.history) note.history = []
    note.history.push({
      content: note.content,
      updatedAt: new Date()
    })
  }

  if (title !== undefined) note.title = title
  if (content !== undefined) note.content = content
  if (tags !== undefined) note.tags = tags
  if (isPinned !== undefined) note.isPinned = isPinned
  if (isFavorite !== undefined) note.isFavorite = isFavorite
  if (color !== undefined) note.color = color
  if (category !== undefined) note.category = category
  if (dueDate !== undefined) note.dueDate = dueDate
  if (priority !== undefined) note.priority = priority
  if (checklist !== undefined) note.checklist = checklist
  if (isPrivate !== undefined) note.isPrivate = isPrivate
  if (collection !== undefined) note.collection = collection
  
  note.updatedAt = new Date()

  res.json(note)
})

// GET analytics
app.get('/analytics', (req, res) => {
  const total = notes.length
  const pinned = notes.filter(n => n.isPinned).length
  const favorites = notes.filter(n => n.isFavorite).length
  const byCategory = {}
  const byPriority = { high: 0, medium: 0, low: 0 }
  const completedChecklists = notes.filter(n => n.checklist?.some(item => item.completed)).length

  notes.forEach(n => {
    byCategory[n.category] = (byCategory[n.category] || 0) + 1
    if (n.priority) byPriority[n.priority]++
  })

  res.json({
    total,
    pinned,
    favorites,
    byCategory,
    byPriority,
    completedChecklists,
    avgNotesPerCategory: total > 0 ? (total / Object.keys(byCategory).length).toFixed(1) : 0
  })
})
app.delete('/notes/:id', (req, res) => {
  const index = notes.findIndex(n => n.id === req.params.id)
  
  if (index === -1) {
    return res.status(404).json({ message: 'Note not found' })
  }

  const deletedNote = notes.splice(index, 1)
  res.json(deletedNote[0])
})

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ message: 'Internal Server Error' })
})

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})
