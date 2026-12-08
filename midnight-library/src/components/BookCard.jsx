import { ArrowUpRight, Star } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function BookCard({ book }) {
  return (
    <Link to={`/book/${book.id}`} className="group overflow-hidden rounded-2xl border border-white/10 bg-[#121629] transition duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:shadow-2xl hover:shadow-violet-950/30">
      <div className="relative aspect-[4/4.7] overflow-hidden bg-slate-800">
        <img src={book.cover} alt={`${book.title} cover`} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/50 px-3 py-1 text-[10px] uppercase tracking-wider text-white backdrop-blur">{book.category}</span>
        <span className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 text-xs text-amber-300"><Star size={12} fill="currentColor" /> {book.rating}</span>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div><h3 className="font-display text-lg font-semibold text-white">{book.title}</h3><p className="mt-1 text-sm text-slate-400">{book.author}</p></div>
          <ArrowUpRight size={17} className="mt-1 shrink-0 text-slate-500 transition group-hover:text-violet-300" />
        </div>
      </div>
    </Link>
  )
}
