import { getAllOrdersAdmin } from '@/actions/order'
import OrderStatusSelect from './OrderStatusSelect'

const STATUS_OPTIONS = ['PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED'] as const

const statusColors: Record<string, string> = {
  PENDING: 'bg-surface-container text-on-surface-variant',
  CONFIRMED: 'bg-primary-fixed text-on-primary-fixed',
  SHIPPED: 'bg-secondary-fixed text-on-secondary-fixed',
  DELIVERED: 'bg-tertiary-fixed text-on-tertiary-fixed',
  CANCELLED: 'bg-error-container text-on-error-container',
}

export default async function AdminOrdersPage() {
  const orders = await getAllOrdersAdmin()

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-headline-md text-[32px] text-on-surface">Orders</h1>
        <p className="text-on-surface-variant font-body-md">{orders.length} total orders</p>
      </div>

      <div className="bg-surface border border-outline-variant rounded-sm overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-outline-variant bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm uppercase tracking-widest">
              <th className="text-left p-4">Order</th>
              <th className="text-left p-4">Customer</th>
              <th className="text-left p-4">Items</th>
              <th className="text-left p-4">Total</th>
              <th className="text-left p-4">Status</th>
              <th className="text-left p-4">Date</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-12 text-on-surface-variant">No orders yet.</td>
              </tr>
            ) : (
              orders.map(order => (
                <tr key={order.id} className="border-b border-outline-variant/30 hover:bg-surface-container transition-colors">
                  <td className="p-4 font-mono text-xs text-on-surface-variant">#{order.id.slice(-8).toUpperCase()}</td>
                  <td className="p-4">
                    <p className="font-medium text-on-surface text-sm">{order.user.name}</p>
                    <p className="text-on-surface-variant text-xs">{order.user.email}</p>
                  </td>
                  <td className="p-4 text-on-surface-variant text-sm">{order.orderItems.length} item{order.orderItems.length !== 1 ? 's' : ''}</td>
                  <td className="p-4 font-medium text-on-surface text-sm">${order.totalAmount.toLocaleString()}</td>
                  <td className="p-4">
                    <OrderStatusSelect orderId={order.id} currentStatus={order.status} />
                  </td>
                  <td className="p-4 text-on-surface-variant text-xs">{new Date(order.createdAt).toLocaleDateString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
