# 🚀 Advanced Notes App - Setup & Installation Guide

## Quick Start (5 minutes)

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager
- Any modern web browser

### Installation Steps

#### 1. Setup Backend Server
```bash
cd server
npm install
npm start
```

You should see: `Server is running on http://localhost:3000`

#### 2. Setup Frontend Client (in a new terminal)
```bash
cd client
npm install
npm run dev
```

You should see: `Local: http://localhost:5179`

#### 3. Open in Browser
Visit: `http://localhost:5179`

## 🎯 First Steps

1. **Welcome Note** - You'll see a welcome note. Read it to understand the app!
2. **Create a Note** - Click "Create New Note" and write your first note
3. **Explore Features** - Try:
   - Adding tags (comma-separated)
   - Selecting a category
   - Setting a priority level
   - Changing the note color
   - Setting a due date
4. **Use Templates** - Click on a template to auto-fill a note
5. **Search Notes** - Use the search bar to find notes
6. **Keyboard Shortcuts** - Press `Ctrl+?` to see keyboard shortcuts

## 📁 Project Structure

```
simple-notes-app/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── NoteForm.jsx
│   │   │   ├── NoteCard.jsx
│   │   │   ├── SearchBar.jsx
│   │   │   ├── ChatBot.jsx
│   │   │   ├── RichTextEditor.jsx
│   │   │   ├── ChecklistEditor.jsx
│   │   │   ├── TemplateSelector.jsx
│   │   │   ├── ExportNotes.jsx
│   │   │   ├── AnalyticsDashboard.jsx
│   │   │   ├── KeyboardShortcuts.jsx
│   │   │   ├── AdvancedSearch.jsx
│   │   │   ├── QuickNote.jsx
│   │   │   ├── NoteHistory.jsx
│   │   │   └── NoteTags.jsx
│   │   ├── App.jsx         # Main app component
│   │   ├── main.jsx        # Entry point
│   │   ├── index.css       # Global styles
│   │   └── App.css
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
├── server/                 # Express backend
│   ├── server.js           # REST API
│   └── package.json
└── README.md
```

## 🔧 Configuration

### Client Port (Default: 5179)
Edit `client/vite.config.js`:
```javascript
export default {
  server: {
    port: 5179  // Change this to your preferred port
  }
}
```

### Server Port (Default: 3000)
Edit `server/server.js`:
```javascript
const PORT = 3000  // Change this to your preferred port
```

### API Proxy
The client is configured to proxy API calls to the server. This happens automatically.

## 🛠️ Development

### Running in Development Mode

**Terminal 1 - Backend:**
```bash
cd server
npm start
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

### Useful Commands

**Frontend:**
```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm run preview  # Preview production build
```

**Backend:**
```bash
npm start        # Start server
```

## 📚 Component Overview

### Core Components
- **NoteForm** - Multi-tab form for creating/editing notes
- **NoteCard** - Displays individual notes with actions
- **SearchBar** - Search and filter notes by tags
- **ChatBot** - Floating AI assistant

### Feature Components
- **RichTextEditor** - Format text with bold, italic, underline, code, lists
- **ChecklistEditor** - Manage checklist items within notes
- **TemplateSelector** - 6 pre-made note templates
- **ExportNotes** - Export to JSON, CSV, Markdown, Text
- **AnalyticsDashboard** - Statistics and metrics display
- **KeyboardShortcuts** - Keyboard shortcut help modal
- **AdvancedSearch** - Filter by date, priority, checklist status
- **QuickNote** - Fast note creation widget
- **NoteHistory** - View note revisions
- **NoteTags** - Enhanced tag management

## 🔗 API Endpoints

All endpoints are JSON-based and located at `http://localhost:3000`

### Notes CRUD
```
GET    /notes              - Get all notes
POST   /notes              - Create new note
GET    /notes/:id          - Get single note
PUT    /notes/:id          - Update note
DELETE /notes/:id          - Delete note
```

### Analytics
```
GET    /analytics          - Get statistics
```

## 🎨 Customization

### Colors
Edit colors in component config objects:
```javascript
const colorPresets = {
  blue: '#3b82f6',
  red: '#ef4444',
  green: '#22c55e',
  yellow: '#eab308',
  purple: '#a855f7',
  pink: '#ec4899'
}
```

### Categories
Add categories in `NoteForm.jsx`:
```javascript
const categories = ['general', 'work', 'personal', 'ideas', 'todo', 'important', 'NEW_CATEGORY']
```

### Animations
Global animations are in `client/src/index.css` - CSS keyframes section

## 📦 Dependencies

### Frontend
- React 18.2.0
- Vite 4.4.0
- Tailwind CSS 3.3.0
- PostCSS 8.4.0
- Autoprefixer 10.4.0
- UUID 9.0.0

### Backend
- Express 4.18.2
- CORS 2.8.5
- UUID 9.0.0

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill the process using the port
# On macOS/Linux:
lsof -ti:5179 | xargs kill -9

# On Windows:
netstat -ano | findstr :5179
taskkill /PID <PID> /F
```

### Module Not Found Error
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### CORS Error
Make sure the backend server is running on port 3000. Check `vite.config.js` proxy settings.

### Styles Not Loading
```bash
# Rebuild Tailwind CSS
npm run build
```

## 📊 Data Format

Notes are stored as JSON with this structure:
```json
{
  "id": "uuid",
  "title": "string",
  "content": "string",
  "tags": ["string"],
  "category": "string",
  "color": "string",
  "priority": "high|medium|low",
  "isPinned": "boolean",
  "isFavorite": "boolean",
  "isPrivate": "boolean",
  "dueDate": "ISO string or null",
  "checklist": [
    {
      "id": "uuid",
      "text": "string",
      "completed": "boolean"
    }
  ],
  "richText": "boolean",
  "template": "string or null",
  "history": [
    {
      "content": "string",
      "timestamp": "ISO string"
    }
  ],
  "collection": "string or null",
  "createdAt": "ISO string",
  "updatedAt": "ISO string"
}
```

## 🔐 Security Notes

- All data is stored **in-memory** - resets on server restart
- For production, add a real database (MongoDB, PostgreSQL, etc.)
- Add authentication before deploying
- Sanitize inputs on the backend
- Use HTTPS in production

## 📈 Performance Tips

1. **Limit Notes** - Performance may degrade with 1000+ notes in memory
2. **Clear History** - Old history entries increase memory usage
3. **Export Regularly** - Backup important notes as JSON
4. **Optimize Filters** - Use specific filters instead of showing all notes

## 🚀 Production Deployment

### Build Frontend
```bash
cd client
npm run build
# Output goes to client/dist/
```

### Deploy Options
1. **Vercel** - Drag and drop the `dist/` folder
2. **Netlify** - Connect GitHub repo and auto-deploy
3. **AWS S3** - Upload `dist/` contents to S3
4. **Docker** - Create a Dockerfile for containerization

### Set Backend
Update API endpoint in production build:
```javascript
// In App.jsx
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000'
```

## 📞 Support

- Check console for error messages: `F12` → Console tab
- Read the component comments for implementation details
- Check `/FEATURES.md` for feature descriptions

## ✅ Checklist

Before using in production:
- [ ] Add database for persistence
- [ ] Add authentication/login
- [ ] Enable HTTPS
- [ ] Add rate limiting
- [ ] Add error logging
- [ ] Backup important notes
- [ ] Test on multiple browsers
- [ ] Optimize for mobile
- [ ] Add privacy policy
- [ ] Consider GDPR compliance

---

**Happy Note Taking! 📝✨**

For detailed feature documentation, see `/FEATURES.md`
