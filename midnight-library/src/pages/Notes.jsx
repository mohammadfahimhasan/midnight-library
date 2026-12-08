import { FileText, Search } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import NoteForm from '../components/NoteForm'
import NoteItem from '../components/NoteItem'
import PageHeading from '../components/PageHeading'
import { useAuth } from '../context/AuthContext'
import { db } from '../firebase/config'
import { createNote, deleteNote, subscribeToNotes, updateNote } from '../services/notes'

export default function Notes() {
  const { user } = useAuth()
  const [notes, setNotes] = useState([])
  const [search, setSearch] = useState('')
  const [editing, setEditing] = useState(null) // the note being edited, or null
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (!db || !user) return undefined
    return subscribeToNotes(
      user.uid,
      (items) => { setNotes(items); setLoaded(true) },
      (err) => { setError(err.message); setLoaded(true) }
    )
  }, [user])

  async function handleSubmit(values) {
    setError('')
    setBusy(true)
    try {
      if (editing) await updateNote(editing.id, values)
      else await createNote(user.uid, values)
      setEditing(null)
      return true
    } catch (err) {
      setError(err.message)
      return false
    } finally {
      setBusy(false)
    }
  }

  async function handleDelete(id) {
    setError('')
    try {
      await deleteNote(id)
      if (editing?.id === id) setEditing(null)
    } catch (err) {
      setError(err.message)
    }
  }

  function handleEdit(note) {
    setEditing(note)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const term = search.trim().toLowerCase()
  const visible = notes.filter((n) => `${n.title} ${n.content}`.toLowerCase().includes(term))

  return (
    <main className="page-shell py-12">
      <PageHeading eyebrow="Campus Workspace" title="My Notes" description="Create and manage your personal academic notes.">
        <span className="text-sm text-slate-400">{notes.length} total {notes.length === 1 ? 'note' : 'notes'}</span>
      </PageHeading>

      <NoteForm
        key={editing?.id ?? 'new'}
        editingNote={editing}
        busy={busy}
        error={error}
        onSubmit={handleSubmit}
        onCancel={() => { setEditing(null); setError('') }}
      />

      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
        <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search your notes..."
          aria-label="Search notes" className="h-11 pl-11" />
      </div>

      {!loaded ? (
        <p className="py-10 text-center text-slate-400" role="status">Loading your notes...</p>
      ) : visible.length === 0 ? (
        <Card className="items-center py-12 text-center">
          <FileText className="mx-auto mb-3 text-slate-500" size={34} />
          <p className="font-semibold">{term ? 'No matching notes' : 'No notes yet'}</p>
          {!term && <p className="mt-2 text-sm text-slate-400">Create your first note above.</p>}
        </Card>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {visible.map((note) => (
            <NoteItem key={note.id} note={note} onEdit={handleEdit} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </main>
  )
}
