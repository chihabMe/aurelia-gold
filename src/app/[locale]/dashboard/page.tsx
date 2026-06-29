import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { getUserOrders } from '@/actions/order'
import { Link } from '@/i18n/routing'

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)
  if (!session?.user) redirect('/login')

  const orders = await getUserOrders()

  const statusColor: Record<string, string> = {
    PENDING: 'bg-surface-container text-on-surface-variant',
    CONFIRMED: 'bg-primary-fixed text-on-primary-fixed',
    SHIPPED: 'bg-secondary-fixed text-on-secondary-fixed',
    DELIVERED: 'bg-tertiary-fixed text-on-tertiary-fixed',
    CANCELLED: 'bg-error-container text-on-error-container',
  }

  return (
    <div className="flex flex-col md:flex-row max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12 gap-12">
      {/* Sidebar Nav */}
      <aside className="w-full md:w-64 flex-shrink-0">
        <div className="sticky top-40 flex flex-col gap-8">
          <div className="px-4">
            <h2 className="font-headline-md text-[28px] text-on-background mb-1">
              {session.user.name || 'Guest'}
            </h2>
            <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-[0.15em]">
              Client ID: AG-{session.user.id.slice(-5).toUpperCase()}
            </p>
          </div>
          <nav className="flex flex-col gap-1">
            {[
              { label: 'Overview', icon: 'grid_view', href: '/dashboard', active: true },
              { label: 'Saved Jewelry', icon: 'favorite_border', href: '/wishlist' },
              { label: 'Appointments', icon: 'event_available', href: '/dashboard/consultations' },
              { label: 'Profile Settings', icon: 'person', href: '/dashboard/profile' },
            ].map(item => (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center gap-4 px-4 py-3 font-section-title text-section-title uppercase transition-colors border-l-2 ${
                  item.active 
                    ? 'bg-surface-container-low text-primary border-primary' 
                    : 'text-on-surface-variant hover:bg-surface-container-lowest hover:text-primary border-transparent'
                }`}
              >
                <span className="material-symbols-outlined">{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="px-4 pt-8 border-t border-outline-variant">
            <form action="/api/auth/signout" method="POST">
              <button type="submit" className="text-on-surface-variant hover:text-error transition-colors flex items-center gap-2 font-label-sm text-label-sm uppercase">
                <span className="material-symbols-outlined">logout</span>
                Sign Out
              </button>
            </form>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col gap-12 min-w-0">
        <header className="flex justify-between items-end border-b border-outline-variant pb-6">
          <div>
            <h1 className="font-display-lg text-[40px] md:text-[56px] text-on-background leading-tight italic">Dashboard</h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mt-2">An overview of your recent acquisitions and appointments.</p>
          </div>
        </header>

        {/* Top Grid: Orders */}
        <div className="grid grid-cols-1 gap-8">
          {orders.length === 0 ? (
            <div className="bg-surface-container-lowest border border-outline-variant rounded p-12 text-center flex flex-col items-center justify-center min-h-[300px]">
              <span className="material-symbols-outlined text-[64px] text-on-surface-variant mb-4">shopping_bag</span>
              <p className="font-headline-md text-[24px] mb-2 text-on-background">No acquisitions yet</p>
              <p className="font-body-md text-body-md mb-8 text-on-surface-variant max-w-md mx-auto">Your collection begins here. Once you place an order, its provenance and tracking details will appear below.</p>
              <Link href="/shop" className="bg-on-background text-surface px-10 py-4 font-label-caps text-label-caps tracking-[0.2em] uppercase hover:bg-primary transition-colors duration-300">
                Browse the Collection
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-section-title text-section-title uppercase text-on-surface-variant tracking-[0.15em]">Recent Orders</h3>
                <Link href="/shop" className="font-label-sm text-label-sm text-primary uppercase hover:underline decoration-primary-container underline-offset-4">Continue Shopping</Link>
              </div>
              
              {orders.map(order => (
                <div key={order.id} className="bg-surface-container-lowest border border-outline-variant rounded p-6 md:p-8 flex flex-col h-full group hover:shadow-lg transition-shadow">
                  <div className="flex flex-col sm:flex-row justify-between items-start mb-6 pb-6 border-b border-outline-variant">
                    <div>
                      <p className="font-label-sm text-label-sm text-on-surface-variant mb-1 uppercase">Order #AG-{order.id.slice(-5).toUpperCase()}</p>
                      <h4 className="font-headline-md text-[24px] text-on-background mb-2">
                        {new Date(order.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                      </h4>
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${order.status === 'CONFIRMED' ? 'bg-primary' : 'bg-secondary'}`}></div>
                        <span className="font-body-md text-body-md text-on-surface-variant uppercase text-sm tracking-widest">{order.status.replace('_', ' ')}</span>
                      </div>
                    </div>
                    <div className="mt-4 sm:mt-0 text-right">
                      <span className="font-body-lg text-[20px] text-on-background">${order.totalAmount.toLocaleString()}</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-4">
                    {order.orderItems.map(item => (
                      <div key={item.id} className="flex items-center justify-between py-2">
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 bg-surface-container-high overflow-hidden rounded">
                            {/* Placeholder for item image */}
                            <span className="w-full h-full flex items-center justify-center material-symbols-outlined text-on-surface-variant">diamond</span>
                          </div>
                          <div>
                            <p className="font-body-md font-bold text-on-surface">{item.product.name}</p>
                            <p className="font-label-sm text-secondary uppercase tracking-widest mt-1">QTY: {item.quantity}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}