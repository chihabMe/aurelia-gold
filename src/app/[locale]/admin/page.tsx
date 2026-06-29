import { getAllOrdersAdmin } from '@/actions/order'
import { getAllConsultationsAdmin } from '@/actions/consultation'
import { getAllProductsAdmin } from '@/actions/product'
import { Link } from '@/i18n/routing'

export default async function AdminDashboard() {
  const [orders, consultations, products] = await Promise.all([
    getAllOrdersAdmin(),
    getAllConsultationsAdmin(),
    getAllProductsAdmin(),
  ])

  const stats = [
    { label: 'Total Products', value: products.length, icon: 'diamond', href: '/admin/products' },
    { label: 'Total Orders', value: orders.length, icon: 'package', href: '/admin/orders' },
    { label: 'Pending Consultations', value: consultations.filter(c => c.status === 'PENDING').length, icon: 'chat', href: '/admin/consultations' },
    { label: 'Revenue', value: `$${orders.reduce((s, o) => s + o.totalAmount, 0).toLocaleString()}`, icon: 'payments', href: '/admin/orders' },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-headline-md text-[32px] text-on-surface">Dashboard</h1>
        <p className="text-on-surface-variant font-body-md">Welcome to the Aurelia Gold admin panel.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map(s => (
          <Link key={s.label} href={s.href} className="bg-surface border border-outline-variant rounded-sm p-6 hover:border-primary transition-colors">
            <span className="material-symbols-outlined text-primary text-[24px] block mb-3">{s.icon}</span>
            <p className="font-display-lg text-[32px] text-on-surface">{s.value}</p>
            <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mt-1">{s.label}</p>
          </Link>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="bg-surface border border-outline-variant rounded-sm p-6 mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-headline-md text-[20px] text-on-surface">Recent Orders</h2>
          <Link href="/admin/orders" className="text-primary font-label-sm text-label-sm uppercase tracking-widest hover:opacity-70">View All</Link>
        </div>
        {orders.length === 0 ? (
          <p className="text-on-surface-variant text-sm">No orders yet.</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-outline-variant text-on-surface-variant font-label-sm text-label-sm uppercase tracking-widest">
                <th className="text-left pb-3">Order ID</th>
                <th className="text-left pb-3">Customer</th>
                <th className="text-left pb-3">Amount</th>
                <th className="text-left pb-3">Status</th>
                <th className="text-left pb-3">Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 5).map(order => (
                <tr key={order.id} className="border-b border-outline-variant/30 hover:bg-surface-container transition-colors">
                  <td className="py-3 font-mono text-xs">#{order.id.slice(-8).toUpperCase()}</td>
                  <td className="py-3">{order.user.name || order.user.email}</td>
                  <td className="py-3 font-medium">${order.totalAmount.toLocaleString()}</td>
                  <td className="py-3">
                    <span className="px-2 py-1 bg-surface-container rounded-full text-xs">{order.status}</span>
                  </td>
                  <td className="py-3 text-on-surface-variant">{new Date(order.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Pending Consultations */}
      <div className="bg-surface border border-outline-variant rounded-sm p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-headline-md text-[20px] text-on-surface">Pending Consultations</h2>
          <Link href="/admin/consultations" className="text-primary font-label-sm text-label-sm uppercase tracking-widest hover:opacity-70">View All</Link>
        </div>
        {consultations.filter(c => c.status === 'PENDING').length === 0 ? (
          <p className="text-on-surface-variant text-sm">No pending consultations.</p>
        ) : (
          <div className="space-y-3">
            {consultations.filter(c => c.status === 'PENDING').slice(0, 5).map(c => (
              <div key={c.id} className="flex justify-between items-center border-b border-outline-variant/30 pb-3">
                <div>
                  <p className="font-medium text-on-surface">{c.name}</p>
                  <p className="text-on-surface-variant text-xs">{c.subject}</p>
                </div>
                <p className="text-on-surface-variant text-xs">{new Date(c.createdAt).toLocaleDateString()}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
