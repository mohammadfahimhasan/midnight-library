import { Outlet } from 'react-router-dom'
import Footer from './Footer'
import Navbar from './Navbar'
import ScrollToTop from './ScrollToTop'

// Shared application layout: navigation on top, page content, footer.
export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-[#090b16] text-slate-100">
      <ScrollToTop />
      <Navbar />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
    </div>
  )
}
