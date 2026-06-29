import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { Link } from '@/i18n/routing'
import prisma from '@/lib/prisma'

export default async function DashboardConsultationsPage() {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) redirect('/login')

  const consultations = await prisma.consultation.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: 'desc' }
  })

  const statusColor: Record<string, string> = {
    PENDING: 'bg-surface-container text-on-surface-variant',
    IN_REVIEW: 'bg-primary-fixed text-on-primary-fixed',
    CONTACTED: 'bg-secondary-fixed text-on-secondary-fixed',
    CLOSED: 'bg-outline-variant text-on-surface-variant',
  }

  return (
    <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12">
      <div className="mb-10">
        <p className="font-section-title text-section-title text-primary uppercase tracking-widest mb-2">My Account</p>
        <h1 className="font-display-lg text-display-lg-mobile md:text-headline-md text-on-surface">Consultations</h1>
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
                  item.href === '/dashboard/consultations' 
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

        {/* Consultations Panel */}
        <div className="md:col-span-3">
          <div className="flex justify-between items-center mb-6 pb-4 border-b border-outline-variant">
            <h2 className="font-headline-md text-[24px] text-on-surface">Bespoke Design Requests</h2>
            <Link href="/consultation" className="font-label-sm text-label-sm uppercase tracking-widest text-primary hover:opacity-70 transition-opacity">
              New Request
            </Link>
          </div>

          {consultations.length === 0 ? (
            <div className="text-center py-20 text-on-surface-variant">
              <span className="material-symbols-outlined text-[64px] block mb-4">chat</span>
              <p className="font-headline-md text-[24px] mb-2">No consultations yet</p>
              <p className="font-body-md text-body-md mb-8">Work with our master jewelers to create a bespoke piece.</p>
              <Link href="/consultation" className="bg-primary text-on-primary px-8 py-3 font-label-sm text-label-sm uppercase tracking-widest hover:opacity-90 transition-opacity rounded-sm">
                Book a Consultation
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {consultations.map(consultation => (
                <div key={consultation.id} className="border border-outline-variant rounded-sm p-6 hover:border-primary transition-colors">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-headline-md text-on-surface mb-1">{consultation.subject}</h3>
                      <p className="font-body-md text-body-md text-on-surface-variant">
                        {new Date(consultation.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                      </p>
                    </div>
                    <span className={`font-label-sm text-label-sm uppercase tracking-widest px-3 py-1 rounded-full ${statusColor[consultation.status] || ''}`}>
                      {consultation.status.replace('_', ' ')}
                    </span>
                  </div>
                  <p className="font-body-md text-on-surface mt-4 p-4 bg-surface-container-lowest border border-outline-variant rounded-sm italic">
                    "{consultation.message}"
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
