import { Link, Route, Routes } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'

import BookDetails from './pages/BookDetails'
import Dashboard from './pages/Dashboard'
import Home from './pages/Home'
import Library from './pages/Library'
import Login from './pages/Login'
import Notes from './pages/Notes'
import Profile from './pages/Profile'
import Reading from './pages/Reading'
import Register from './pages/Register'

function NotFound() {
  return (
    <main className="page-shell py-28 text-center">
      <p className="text-xs font-semibold uppercase tracking-[.25em] text-violet-300">Error 404</p>
      <h1 className="font-display mt-3 text-4xl">Page not found</h1>
      <p className="mt-3 text-slate-400">The page you are looking for does not exist.</p>
      <Link to="/" className="mt-8 inline-block"><Button size="lg">Back to home</Button></Link>
    </main>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Public */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/library" element={<Library />} />
        <Route path="/book/:id" element={<BookDetails />} />
        <Route path="/read/:id" element={<Reading />} />

        {/* Protected: authenticated, email-verified @ac.bd users only */}
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/notes" element={<ProtectedRoute><Notes /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

        {/* Fallback */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
