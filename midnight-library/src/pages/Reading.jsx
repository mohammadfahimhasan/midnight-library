 
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Moon,
  Sun,
  Minus,
  Plus,
  BookOpen,
  List
} from 'lucide-react'
import { books } from '../data/books'

export default function Reading() {
  const { id } = useParams()
  const book = books.find((item) => item.id === id)

  const [fontSize, setFontSize] = useState(18)
  const [darkMode, setDarkMode] = useState(true)

  const [page, setPage] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem('readingProgress') || '{}'
      )
      return saved[id] || 1
    } catch {
      return 1
    }
  })

  // Demo chapters and pages
  const chapters = [
    {
      title: 'Chapter 1: The Beginning',
      pages: [
        `Welcome to ${book?.title || 'this book'}.

This reading space is designed for curious minds. Every story begins somewhere, and every journey starts with a single page.

${book?.description || 'Discover a new world through reading.'}`,

        'A good book invites readers to slow down, observe the world, and discover new ideas. Each page offers an opportunity to think, learn, and explore something different.',

        'As the journey continues, remember that reading is not just about finishing pages. It is about understanding ideas and enjoying the experience.'
      ]
    },
    {
      title: 'Chapter 2: Exploring Ideas',
      pages: [
        'Every experience brings a new perspective. Sometimes the smallest details can help us understand something much bigger.',

        'Stories allow us to explore different viewpoints. They encourage curiosity, imagination, and thoughtful reflection.',

        'Take your time with every page. Pause when an idea interests you, and think about what it means.'
      ]
    },
    {
      title: 'Chapter 3: A New Perspective',
      pages: [
        'As the journey moves forward, familiar ideas may begin to look different. Learning often starts with asking better questions.',

        'Books can introduce us to new possibilities. The knowledge we discover today may inspire what we do tomorrow.',

        'You have reached the end of this demo reading experience. Keep exploring, keep learning, and enjoy your next book.'
      ]
    }
  ]

  const pages = chapters.flatMap((chapter) => chapter.pages)
  const totalPages = pages.length

  const safePage = Math.min(Math.max(page, 1), totalPages)
  const progress = Math.round((safePage / totalPages) * 100)

  const currentChapter = Math.floor((safePage - 1) / 3)
  const chapterPage = ((safePage - 1) % 3) + 1

  useEffect(() => {
    if (!book) return

    try {
      const saved = JSON.parse(
        localStorage.getItem('readingProgress') || '{}'
      )

      saved[book.id] = safePage

      localStorage.setItem(
        'readingProgress',
        JSON.stringify(saved)
      )
    } catch (error) {
      console.error('Could not save reading progress:', error)
    }
  }, [safePage, book])

  if (!book) {
    return (
      <main className="page-shell py-24 text-center">
        <h1 className="font-display text-3xl">Book not found</h1>
        <Link
          to="/library"
          className="mt-5 inline-block text-violet-300"
        >
          Back to Library
        </Link>
      </main>
    )
  }

  const changePage = (nextPage) => {
    setPage(Math.min(Math.max(nextPage, 1), totalPages))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <main
      className={`min-h-screen transition-colors duration-300 ${
        darkMode
          ? 'bg-[#11111b] text-slate-200'
          : 'bg-[#faf7f0] text-slate-800'
      }`}
    >
      {/* Header */}
      <header className={`sticky top-0 z-20 border-b backdrop-blur ${
        darkMode
          ? 'border-white/10 bg-[#11111b]/95'
          : 'border-slate-200 bg-[#faf7f0]/95'
      }`}>
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-5 py-4">

          <Link
            to={`/book/${book.id}`}
            className="flex items-center gap-2 text-sm text-violet-400 hover:text-violet-300"
          >
            <ArrowLeft size={18} />
            Back
          </Link>

          <div className="text-center">
            <h1 className="font-display text-sm font-semibold sm:text-lg">
              {book.title}
            </h1>
            <p className="text-xs text-slate-400">
              {book.author}
            </p>
          </div>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="rounded-full border border-white/10 p-2 hover:bg-white/10"
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>

        {/* Progress Bar */}
        <div className="h-1 bg-slate-700/30">
          <div
            className="h-full bg-violet-500 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </header>

      {/* Reader */}
      <section className="mx-auto max-w-3xl px-5 py-12 sm:py-16">

        {/* Toolbar */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">

          <span className="flex items-center gap-2 text-sm text-slate-400">
            <BookOpen size={17} />
            Reading Preview
          </span>

          <div className="flex items-center gap-3">

            <button
              onClick={() => setFontSize(Math.max(14, fontSize - 2))}
              disabled={fontSize <= 14}
              className="rounded-lg border border-white/10 p-2 disabled:opacity-30"
              aria-label="Decrease font size"
            >
              <Minus size={16} />
            </button>

            <span className="text-sm">{fontSize}px</span>

            <button
              onClick={() => setFontSize(Math.min(28, fontSize + 2))}
              disabled={fontSize >= 28}
              className="rounded-lg border border-white/10 p-2 disabled:opacity-30"
              aria-label="Increase font size"
            >
              <Plus size={16} />
            </button>

          </div>
        </div>

        {/* Book Information */}
        <div className="mb-10 text-center">

          <img
            src={book.cover}
            alt={`${book.title} cover`}
            className="mx-auto mb-7 h-52 w-36 rounded-xl object-cover shadow-xl"
          />

          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-violet-400">
            {book.category}
          </p>

          <h2 className="font-display text-3xl font-semibold sm:text-4xl">
            {book.title}
          </h2>

          <p className="mt-3 text-slate-400">
            By {book.author}
          </p>

        </div>

        {/* Chapter Selector */}
        <div className="mb-8">
          <label className="mb-3 flex items-center gap-2 text-sm text-slate-400">
            <List size={17} />
            Select Chapter
          </label>

          <select
            value={currentChapter}
            onChange={(e) => {
              changePage(Number(e.target.value) * 3 + 1)
            }}
            className={`w-full rounded-xl border px-4 py-3 outline-none ${
              darkMode
                ? 'border-white/10 bg-[#1c1c2a] text-white'
                : 'border-slate-200 bg-white text-slate-800'
            }`}
          >
            {chapters.map((chapter, index) => (
              <option key={index} value={index}>
                {chapter.title}
              </option>
            ))}
          </select>
        </div>

        {/* Page Information */}
        <div className="mb-8 border-y border-white/10 py-5 text-center">
          <p className="text-sm text-slate-400">
            Page {safePage} of {totalPages}
          </p>

          <p className="mt-1 text-xs text-violet-400">
            Chapter {currentChapter + 1} · Page {chapterPage} of 3
          </p>
        </div>

        {/* Reading Content */}
        <article
          className="min-h-[300px] leading-[2]"
          style={{ fontSize: `${fontSize}px` }}
        >
          <h3 className="font-display mb-8 text-2xl font-semibold">
            {chapters[currentChapter].title}
          </h3>

          <p className="whitespace-pre-line">
            {pages[safePage - 1]}
          </p>

          <p className="mt-10 border-t border-white/10 pt-6 text-xs text-slate-400">
            Demo reading content. Replace with legally available
            or licensed book content before publishing.
          </p>
        </article>

        {/* Navigation */}
        <div className="mt-14 flex items-center justify-between gap-3 border-t border-white/10 pt-7">

          <button
            onClick={() => changePage(safePage - 1)}
            disabled={safePage === 1}
            className="flex items-center gap-2 rounded-full border border-white/10 px-4 py-3 text-sm hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30 sm:px-5"
          >
            <ChevronLeft size={18} />
            Previous
          </button>

          <span className="text-sm text-slate-400">
            {progress}%
          </span>

          <button
            onClick={() => changePage(safePage + 1)}
            disabled={safePage === totalPages}
            className="flex items-center gap-2 rounded-full bg-violet-600 px-4 py-3 text-sm text-white hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-30 sm:px-5"
          >
            Next
            <ChevronRight size={18} />
          </button>

        </div>

        {/* Completion */}
        {safePage === totalPages && (
          <div className="mt-8 rounded-2xl border border-violet-400/20 bg-violet-400/10 p-6 text-center">
            <BookOpen className="mx-auto mb-3 text-violet-400" size={28} />

            <h3 className="font-display text-xl font-semibold">
              Demo Completed!
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              You have completed this reading preview.
            </p>

            <Link
              to="/library"
              className="mt-5 inline-block rounded-full bg-violet-600 px-6 py-3 text-sm text-white hover:bg-violet-500"
            >
              Explore More Books
            </Link>
          </div>
        )}

      </section>
    </main>
  )
}
