import { LogOut, Mail, UserRound } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import PageHeading from '../components/PageHeading'
import { useAuth } from '../context/AuthContext'

export default function Profile() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    await logout()
    navigate('/login', { replace: true })
  }

  return (
    <main className="page-shell min-h-[60vh] py-12">
      <PageHeading eyebrow="Campus Workspace" title="My Profile" />
      <Card className="max-w-2xl">
        <CardContent className="space-y-6">
          <div className="flex items-center gap-4">
            <span className="grid h-16 w-16 place-items-center rounded-2xl bg-violet-400/15 text-violet-300"><UserRound size={30} /></span>
            <div>
              <h2 className="font-display text-2xl">{user?.displayName || 'Student'}</h2>
              <p className="text-sm text-slate-500">Verified institutional member</p>
            </div>
          </div>
          <p className="flex items-center gap-3 border-t border-white/10 pt-6 text-sm text-slate-300 break-all">
            <Mail size={17} className="shrink-0 text-violet-300" />{user?.email}
          </p>
          <Button variant="outline" onClick={handleLogout}><LogOut /> Sign out</Button>
        </CardContent>
      </Card>
    </main>
  )
}
