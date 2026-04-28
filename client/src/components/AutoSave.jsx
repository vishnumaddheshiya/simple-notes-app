import { useEffect, useRef, useState } from 'react'

export default function AutoSave({ note, onAutoSave, isDark }) {
  const lastSaveRef = useRef(null)
  const timeoutRef = useRef(null)
  const [saveStatus, setSaveStatus] = useState('saved')
  const [lastSaveTime, setLastSaveTime] = useState(null)

  useEffect(() => {
    if (!note) return

    // Clear previous timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    // Mark as unsaved
    setSaveStatus('unsaved')

    // Schedule save after 3 seconds of inactivity
    timeoutRef.current = setTimeout(async () => {
      try {
        setSaveStatus('saving')
        await onAutoSave(note)
        setSaveStatus('saved')
        setLastSaveTime(new Date().toLocaleTimeString())
        lastSaveRef.current = JSON.stringify(note)
      } catch (error) {
        setSaveStatus('error')
        console.error('Auto-save error:', error)
      }
    }, 3000)

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [note])

  return (
    <div className={`flex items-center gap-2 text-xs font-semibold ${
      isDark ? 'text-gray-400' : 'text-gray-600'
    }`}>
      <span>
        {saveStatus === 'saving' && '💾 Saving...'}
        {saveStatus === 'saved' && '✅ Saved'}
        {saveStatus === 'unsaved' && '⚪ Unsaved'}
        {saveStatus === 'error' && '❌ Save failed'}
      </span>
      {lastSaveTime && (
        <span className={isDark ? 'text-gray-500' : 'text-gray-500'}>
          ({lastSaveTime})
        </span>
      )}
    </div>
  )
}
