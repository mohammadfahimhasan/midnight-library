import { useState } from 'react'
import { Plus, Save } from 'lucide-react'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

// Form state lives here; the parent passes the note being edited (if any)
// and handlers through props. The parent re-mounts it with a `key` when the
// edited note changes, so the fields always start from the right values.
export default function NoteForm({ editingNote, busy, error, onSubmit, onCancel }) {
  const [title, setTitle] = useState(editingNote?.title ?? '')
  const [content, setContent] = useState(editingNote?.content ?? '')
  const [localError, setLocalError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    if (!title.trim() || !content.trim()) {
      setLocalError('Title and content are required.')
      return
    }
    setLocalError('')
    const ok = await onSubmit({ title, content })
    if (ok && !editingNote) {
      setTitle('')
      setContent('')
    }
  }

  const message = localError || error

  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle className="text-xl">{editingNote ? 'Edit note' : 'Create a note'}</CardTitle>
      </CardHeader>
      <CardContent>
        {message && <Alert variant="destructive" className="mb-4">{message}</Alert>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={120}
            placeholder="Note title"
            aria-label="Note title"
            className="h-11"
          />
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            maxLength={12000}
            rows={5}
            placeholder="Write your note..."
            aria-label="Note content"
          />
          <div className="flex flex-wrap gap-3">
            <Button type="submit" size="lg" disabled={busy}>
              {editingNote ? <><Save /> Update note</> : <><Plus /> Save note</>}
            </Button>
            {editingNote && (
              <Button type="button" size="lg" variant="outline" onClick={onCancel}>
                Cancel
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
