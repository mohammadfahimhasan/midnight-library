 
import { ArrowLeft, BookOpen, Star, Bookmark } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { books } from '../data/books'

export default function BookDetails() {
  const { id } = useParams()
  const book = books.find((item) => item.id === id)

  if (!book) {
    return (
      <main className="page-shell py-24 text-center">
        <h1 className="font-display text-3xl">Book not found</h1>
        <Link
          className="mt-5 inline-block text-violet-300"
          to="/library"
        >
          Back to library
        </Link>
      </main>
    )
  }

  return (
    <main className="page-shell min-h-[70vh] py-16">
      <Link
        to="/library"
        className="mb-10 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"
      >
        <ArrowLeft size={16} />
        Back to library
      </Link>

      <div className="grid items-start gap-12 md:grid-cols-[300px_1fr]">
        <img
          src={book.cover}
          alt={`${book.title} cover`}
          className="mx-auto aspect-[4/5] w-full max-w-[300px] rounded-2xl object-cover shadow-2xl shadow-violet-950/30"
        />

        <div className="pt-2">
          <span className="rounded-full bg-violet-400/10 px-3 py-1.5 text-xs text-violet-300">
            {book.category}
          </span>

          <h1 className="font-display mt-6 text-4xl font-semibold sm:text-5xl">
            {book.title}
          </h1>

          <p className="mt-3 text-lg text-slate-400">
            by {book.author}
          </p>

          <div className="mt-5 flex items-center gap-2 text-amber-300">
            <Star size={16} fill="currentColor" />
            {book.rating}
            <span className="text-sm text-slate-500">
              · Published {book.year}
            </span>
          </div>

          <p className="mt-8 max-w-2xl text-base leading-8 text-slate-300">
            {book.description}
          </p>

          <div className="mt-9 flex flex-wrap gap-3">

            {/* Read Book Button */}
            <Link
              to={`/read/${book.id}`}
              className="inline-flex items-center gap-2 rounded-full bg-violet-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-400"
            >
              <BookOpen size={18} />
              Read Book
            </Link>

            {/* Browse More */}
            <Link
              to="/library"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 text-sm text-slate-300 transition hover:bg-white/5"
            >
              <Bookmark size={17} />
              Browse More
            </Link>

          </div>
        </div>
      </div>
    </main>
  )
}
