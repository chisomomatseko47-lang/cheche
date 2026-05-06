export default function AdminPage() {
  return (
    <main className="mx-auto max-w-7xl space-y-7 px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="font-heading text-3xl font-bold">Admin Dashboard</h1>

      <section className="grid gap-5 md:grid-cols-3">
        <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-600">Vehicles in stock</p>
          <p className="mt-1 text-3xl font-bold text-auto-primary">15</p>
        </article>
        <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-600">Farm products</p>
          <p className="mt-1 text-3xl font-bold text-agro-primary">18</p>
        </article>
        <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-600">WhatsApp inquiries</p>
          <p className="mt-1 text-3xl font-bold text-brand-orange">7</p>
        </article>
      </section>
    </main>
  )
}
