import { BookOpen, FileText, Plus } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import PageHeading from '../components/PageHeading'
import SummaryCard from '../components/SummaryCard'
import { useAuth } from '../context/AuthContext'
import { db } from '../firebase/config'
import { subscribeToNotes } from '../services/notes'

export default function Dashboard() {
  const { user } = useAuth()
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!db || !user) return undefined
    return subscribeToNotes(
      user.uid,
      (items) => { setNotes(items); setLoading(false) },
      (err) => { setError(err.message); setLoading(false) }
    )
  }, [user])

  const recent = notes.slice(0, 3)

  return (
    <main className="page-shell py-12">
      <PageHeading
        eyebrow="Campus Workspace"
        title={`Welcome, ${user?.displayName || 'Student'}.`}
        description="Your personal academic workspace is ready."
      />
      {error && <Alert variant="destructive" className="mb-6">{error}</Alert>}

      <div className="grid gap-5 sm:grid-cols-2">
        <SummaryCard icon={FileText} label="Your notes" value={loading ? '…' : notes.length} hint="Notes saved to your account" />
        <SummaryCard icon={BookOpen} label="Signed in as" value={user?.email} hint="Verified institutional account" hintClassName="text-emerald-300" />
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="text-lg">Recent notes</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p className="text-sm text-slate-400">Loading...</p>
          ) : recent.length === 0 ? (
            <p className="text-sm text-slate-400">You have no notes yet. Create your first one.</p>
          ) : (
            <ul className="divide-y divide-white/10">
              {recent.map((note) => (
                <li key={note.id} className="py-3">
                  <p className="font-medium break-words">{note.title}</p>
                  <p className="mt-1 line-clamp-2 text-sm text-slate-400">{note.content}</p>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>

      <div className="mt-7">
        <Link to="/notes"><Button size="lg" className="h-11 px-5"><Plus /> Open My Notes</Button></Link>
      </div>
    </main>
  )
}
