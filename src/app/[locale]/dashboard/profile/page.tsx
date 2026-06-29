import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { Link } from '@/i18n/routing'
import prisma from '@/lib/prisma'

export default async function DashboardProfilePage() {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) redirect('/login')

  const user = await prisma.user.findUnique({
    where: { id: session.user.id }
  })

  return (
    <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12">
      <div className="mb-10">
        <p className="font-section-title text-section-title text-primary uppercase tracking-widest mb-2">My Account</p>
        <h1 className="font-display-lg text-display-lg-mobile md:text-headline-md text-on-surface">Profile Settings</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter">
        {/* Sidebar Nav */}
        <aside className="md:col-span-1">
          <nav className="flex flex-col gap-1">
            {[
              { label: 'Orders', icon: 'package', href: '/dashboard' },
              { label: 'Wishlist', icon: 'favorite', href: '/dashboard/wishlist' },
              { label: 'Consultations', icon: 'chat', href: '/dashboard/consultations' },
              { label: 'Profile', icon: 'person', href: '/dashboard/profile' },
            ].map(item => (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-sm font-body-md text-body-md transition-all ${
                  item.href === '/dashboard/profile' 
                    ? 'bg-primary text-on-primary' 
                    : 'text-on-surface-variant hover:text-primary hover:bg-surface-container'
                }`}
              >
                <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                {item.label}
              </Link>
            ))}
            <hr className="border-outline-variant my-2" />
            <form action="/api/auth/signout" method="POST">
              <button type="submit" className="flex items-center gap-3 px-4 py-3 rounded-sm text-on-surface-variant hover:text-error transition-all font-body-md text-body-md w-full">
                <span className="material-symbols-outlined text-[20px]">logout</span>
                Sign Out
              </button>
            </form>
          </nav>
        </aside>

        {/* Profile Panel */}
        <div className="md:col-span-3">
          <div className="flex justify-between items-center mb-6 pb-4 border-b border-outline-variant">
            <h2 className="font-headline-md text-[24px] text-on-surface">Personal Information</h2>
          </div>

          <div className="bg-surface border border-outline-variant rounded-sm p-8 max-w-2xl">
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block font-label-sm uppercase text-section-title text-on-surface-variant mb-2">Full Name</label>
                <input type="text" id="name" defaultValue={user?.name || ''} className="block w-full border-0 border-b border-outline-variant bg-transparent py-2 px-0 text-on-surface focus:border-primary focus:ring-0 sm:text-sm transition-colors" />
              </div>
              
              <div>
                <label htmlFor="email" className="block font-label-sm uppercase text-section-title text-on-surface-variant mb-2">Email Address</label>
                <input type="email" id="email" defaultValue={user?.email || ''} readOnly className="block w-full border-0 border-b border-outline-variant bg-transparent py-2 px-0 text-on-surface-variant focus:border-primary focus:ring-0 sm:text-sm transition-colors opacity-70 cursor-not-allowed" />
                <p className="mt-2 text-xs text-on-surface-variant">Email addresses cannot be changed currently.</p>
              </div>

              <div className="pt-6">
                <button type="button" className="bg-primary text-on-primary py-3 px-8 font-label-sm text-label-sm uppercase tracking-widest hover:opacity-90 transition-opacity">
                  Update Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
