export default function AgroB2BPage() {
  return (
    <main className="mx-auto max-w-7xl space-y-7 px-4 py-8 sm:px-6 lg:px-8">
      <section className="rounded-2xl bg-agro-primary p-8 text-white shadow-soft">
        <h1 className="font-heading text-3xl font-bold">B2B Wholesale Portal</h1>
        <p className="mt-2 max-w-2xl text-white/90">
          Enterprise buyers can access tiered pricing, scheduled deliveries, invoice history, and account support.
        </p>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="font-heading text-xl font-bold">Wholesale tiers</h2>
          <ul className="mt-3 space-y-2 text-sm text-gray-700">
            <li>Tier 1: 1-50 units or equivalent</li>
            <li>Tier 2: 51-200 units or equivalent</li>
            <li>Tier 3: 201+ units or contract accounts</li>
          </ul>
        </article>
        <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="font-heading text-xl font-bold">Credit terms application</h2>
          <p className="mt-3 text-sm text-gray-700">
            Submit your company profile and procurement schedule to activate credit workflow review.
          </p>
        </article>
      </section>
    </main>
  )
}
