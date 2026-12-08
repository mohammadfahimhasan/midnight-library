import { ArrowRight, Cloud, FileText, ShieldCheck, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import BookCard from '../components/BookCard'
import { books } from '../data/books'
import { useAuth } from '../context/AuthContext'

const features = [
  { icon: ShieldCheck, title: 'Institutional sign-in', text: 'Register and sign in with your verified @ac.bd email address.' },
  { icon: FileText, title: 'Personal notes', text: 'Add, view, edit and remove your own study notes in a private area.' },
  { icon: Cloud, title: 'Saved in the cloud', text: 'Your notes are stored securely and only you can open them.' },
]

export default function Home() {
  const { user } = useAuth()
  return (
    <>
      <section className="soft-grid relative overflow-hidden">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-violet-600/20 blur-[110px]" />
        <div className="page-shell relative py-20 text-center sm:py-28">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-violet-300/10 px-4 py-2 text-xs tracking-wide text-violet-200">
            <Sparkles size={14} /> FOR UNIVERSITY STUDENTS
          </div>
          <h1 className="font-display mx-auto max-w-3xl text-4xl font-semibold leading-[1.15] tracking-tight sm:text-6xl">
            Your private <span className="text-violet-300">Campus Workspace</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-slate-400">
            A lightweight online workspace where students sign in with their institutional email and keep personal notes in one calm place.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            {user ? (
              <Link to="/dashboard"><Button size="lg" className="h-11 px-6">Open my dashboard <ArrowRight /></Button></Link>
            ) : (
              <>
                <Link to="/login"><Button size="lg" className="h-11 px-6">Sign in <ArrowRight /></Button></Link>
                <Link to="/register"><Button size="lg" variant="outline" className="h-11 px-6">Create an account</Button></Link>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="page-shell py-16" aria-labelledby="features-heading">
        <h2 id="features-heading" className="font-display mb-8 text-2xl font-semibold sm:text-3xl">What you can do</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <Card key={title}>
              <CardHeader>
                <Icon className="mb-2 text-violet-300" size={26} />
                <CardTitle className="text-lg">{title}</CardTitle>
                <CardDescription>{text}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section className="page-shell py-12">
        <div className="mb-9 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.25em] text-violet-300">From the Midnight Library</p>
            <h2 className="font-display mt-3 text-2xl font-semibold sm:text-3xl">Featured reads</h2>
          </div>
          <Link to="/library" className="hidden items-center gap-2 text-sm text-violet-300 hover:text-white sm:flex">View all books <ArrowRight size={16} /></Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {books.slice(0, 3).map((book) => <BookCard key={book.id} book={book} />)}
        </div>
      </section>
    </>
  )
}
