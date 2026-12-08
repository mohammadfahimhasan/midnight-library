import { Search, SlidersHorizontal } from 'lucide-react'
import { useMemo, useState } from 'react'
import BookCard from '../components/BookCard'
import { books, categories } from '../data/books'

export default function Library() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const filtered = useMemo(() => books.filter((book) => {
    const matchesCategory = category === 'All' || book.category === category
    const text = `${book.title} ${book.author} ${book.category}`.toLowerCase()
    return matchesCategory && text.includes(query.toLowerCase())
  }), [query, category])

  return (
    <main className="page-shell min-h-[70vh] py-16">
      <div className="mb-10"><p className="text-xs font-semibold uppercase tracking-[.25em] text-violet-300">Browse & discover</p><h1 className="font-display mt-3 text-4xl font-semibold sm:text-5xl">The Library</h1><p className="mt-4 max-w-xl leading-7 text-slate-400">Follow your curiosity. Search the shelves and find a story that feels like yours.</p></div>
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <label className="flex w-full items-center gap-3 rounded-xl border border-white/10 bg-white/[.04] px-4 py-3 lg:max-w-sm"><Search size={18} className="text-slate-500" /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search title, author, category..." className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-600" /></label>
        <div className="flex flex-wrap items-center gap-2"><SlidersHorizontal size={16} className="mr-1 text-slate-500" />{categories.map((item) => <button key={item} onClick={() => setCategory(item)} className={`rounded-full px-4 py-2 text-xs transition ${category === item ? 'bg-violet-500 text-white' : 'border border-white/10 text-slate-400 hover:border-violet-300/40 hover:text-white'}`}>{item}</button>)}</div>
      </div>
      <p className="mb-5 text-sm text-slate-500">{filtered.length} {filtered.length === 1 ? 'book' : 'books'} found</p>
      {filtered.length ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{filtered.map((book) => <BookCard key={book.id} book={book} />)}</div> : <div className="rounded-2xl border border-dashed border-white/15 py-20 text-center text-slate-400">No books found. Try another search.</div>}
    </main>
  )
}
