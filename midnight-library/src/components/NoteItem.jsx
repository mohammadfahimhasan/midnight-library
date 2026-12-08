import { useState } from 'react'
import { Pencil, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

function formatDate(createdAt) {
  const date = createdAt?.toDate ? createdAt.toDate() : null
  return date ? date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) : 'Saving…'
}

export default function NoteItem({ note, onEdit, onDelete }) {
  const [confirmOpen, setConfirmOpen] = useState(false)

  async function confirmDelete() {
    await onDelete(note.id)
    setConfirmOpen(false)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg break-words">{note.title}</CardTitle>
        <p className="text-xs text-slate-500">{formatDate(note.createdAt)}</p>
      </CardHeader>
      <CardContent>
        <p className="whitespace-pre-wrap break-words text-sm leading-7 text-slate-400">{note.content}</p>
      </CardContent>
      <CardFooter className="justify-end gap-2">
        <Button variant="outline" size="icon" onClick={() => onEdit(note)} aria-label={`Edit note ${note.title}`}>
          <Pencil />
        </Button>
        <Button variant="destructive" size="icon" onClick={() => setConfirmOpen(true)} aria-label={`Delete note ${note.title}`}>
          <Trash2 />
        </Button>
      </CardFooter>

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete this note?</DialogTitle>
            <DialogDescription>
              “{note.title}” will be permanently removed. This cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
            <Button variant="destructive" onClick={confirmDelete}>Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  )
}
