import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { Link } from '@/i18n/routing'

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions)
  if (!session?.user || (session.user as any).role !== 'ADMIN') {
    redirect('/login')
  }

  const navItems = [
    { href: '/admin', icon: 'dashboard', label: 'Dashboard' },
    { href: '/admin/products', icon: 'diamond', label: 'Products' },
    { href: '/admin/orders', icon: 'package', label: 'Orders' },
    { href: '/admin/consultations', icon: 'chat', label: 'Consultations' },
  ]

  return (
    <div className="flex min-h-screen bg-surface-container-low">
      {/* Sidebar */}
      <aside className="w-64 bg-surface border-r border-outline-variant flex flex-col">
        <div className="p-6 border-b border-outline-variant">
          <Link href="/" className="font-display-lg text-[20px] text-primary tracking-tighter">AURELIA GOLD</Link>
          <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mt-1">Admin Panel</p>
        </div>
        <nav className="flex flex-col gap-1 p-4 flex-1">
          {navItems.map(item => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-4 py-3 rounded-sm text-on-surface-variant hover:text-primary hover:bg-surface-container transition-all font-body-md text-body-md"
            >
              <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-outline-variant">
          <form action="/api/auth/signout" method="POST">
            <button className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:text-error transition-colors text-sm w-full">
              <span className="material-symbols-outlined text-[20px]">logout</span>
              Sign Out
            </button>
          </form>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-auto p-8">
        {children}
      </main>
    </div>
  )
}
