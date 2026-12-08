import { BookOpen } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-white/10 py-8">
      <div className="page-shell flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <Link to="/" className="flex items-center gap-2 text-slate-300">
          <BookOpen size={18} className="text-violet-300" /> <span className="font-display">Campus Workspace</span>
        </Link>
        <p className="text-xs text-slate-500">CSE-2340 Software Development I · IIUC · Mini Project 5–6</p>
      </div>
    </footer>
  )
}
