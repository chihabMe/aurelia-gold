import { getAllConsultationsAdmin, updateConsultationStatus } from '@/actions/consultation'

const statusColors: Record<string, string> = {
  PENDING: 'bg-primary-fixed text-on-primary-fixed',
  IN_REVIEW: 'bg-secondary-fixed text-on-secondary-fixed',
  CONTACTED: 'bg-tertiary-fixed text-on-tertiary-fixed',
  CLOSED: 'bg-surface-container text-on-surface-variant',
}

export default async function AdminConsultationsPage() {
  const consultations = await getAllConsultationsAdmin()

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-headline-md text-[32px] text-on-surface">Consultations</h1>
        <p className="text-on-surface-variant font-body-md">
          {consultations.filter(c => c.status === 'PENDING').length} pending · {consultations.length} total
        </p>
      </div>

      <div className="space-y-4">
        {consultations.length === 0 ? (
          <div className="bg-surface border border-outline-variant rounded-sm p-12 text-center text-on-surface-variant">
            <span className="material-symbols-outlined text-[48px] block mb-3">chat</span>
            No consultations submitted yet.
          </div>
        ) : (
          consultations.map(c => (
            <div key={c.id} className="bg-surface border border-outline-variant rounded-sm p-6 hover:border-primary transition-colors">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="font-medium text-on-surface">{c.name}</h3>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-label-sm ${statusColors[c.status]}`}>
                      {c.status.replace('_', ' ')}
                    </span>
                  </div>
                  <p className="text-on-surface-variant text-sm">{c.email}{c.phone ? ` · ${c.phone}` : ''}</p>
                </div>
                <div className="flex items-center gap-3">
                  <p className="text-on-surface-variant text-xs">{new Date(c.createdAt).toLocaleDateString()}</p>
                  <form action={async (fd: FormData) => {
                    'use server'
                    await updateConsultationStatus(c.id, fd.get('status') as any)
                  }}>
                    <select
                      name="status"
                      defaultValue={c.status}
                      onChange={(e) => e.target.form?.requestSubmit()}
                      className="text-xs border border-outline-variant rounded-sm px-2 py-1 bg-surface text-on-surface cursor-pointer"
                    >
                      <option value="PENDING">Pending</option>
                      <option value="IN_REVIEW">In Review</option>
                      <option value="CONTACTED">Contacted</option>
                      <option value="CLOSED">Closed</option>
                    </select>
                  </form>
                </div>
              </div>
              <div className="bg-surface-container-low p-4 rounded-sm mb-3">
                <p className="font-label-sm text-label-sm text-primary uppercase tracking-widest mb-1">{c.subject}{c.budget ? ` · Budget: ${c.budget}` : ''}</p>
                <p className="text-on-surface-variant text-sm leading-relaxed">{c.message}</p>
              </div>
              {c.adminNotes && (
                <div className="border-l-2 border-primary pl-4">
                  <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mb-1">Admin Notes</p>
                  <p className="text-sm text-on-surface">{c.adminNotes}</p>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  )
}
