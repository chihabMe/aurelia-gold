'use client';

import { updateOrderStatus } from '@/actions/order';
import { useTransition } from 'react';
import { toast } from 'sonner';

const STATUS_OPTIONS = ['PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED'] as const;

const statusColors: Record<string, string> = {
  PENDING: 'bg-surface-container text-on-surface-variant',
  CONFIRMED: 'bg-primary-fixed text-on-primary-fixed',
  SHIPPED: 'bg-secondary-fixed text-on-secondary-fixed',
  DELIVERED: 'bg-tertiary-fixed text-on-tertiary-fixed',
  CANCELLED: 'bg-error-container text-on-error-container',
};

export default function OrderStatusSelect({ 
  orderId, 
  currentStatus 
}: { 
  orderId: string, 
  currentStatus: string 
}) {
  const [isPending, startTransition] = useTransition();

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newStatus = e.target.value as any;
    startTransition(async () => {
      try {
        await updateOrderStatus(orderId, newStatus);
        toast.success(`Order status updated to ${newStatus}`);
      } catch (error) {
        toast.error('Failed to update order status');
      }
    });
  };

  return (
    <select
      disabled={isPending}
      defaultValue={currentStatus}
      onChange={handleStatusChange}
      className={`text-xs px-2 py-1 rounded-full border-0 cursor-pointer font-label-sm ${statusColors[currentStatus]} ${isPending ? 'opacity-50' : ''}`}
    >
      {STATUS_OPTIONS.map(s => (
        <option key={s} value={s}>{s}</option>
      ))}
    </select>
  );
}
