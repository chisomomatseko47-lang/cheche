export default function AboutPage() {
  return (
    <main className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      <section className="rounded-2xl bg-white p-6 shadow-soft">
        <h1 className="font-heading text-3xl font-bold text-zambia-black">About Chiseche Logistics</h1>
        <p className="mt-3 max-w-3xl text-gray-700">
          Chiseche Logistics Limited is a proudly Zambian company operating in agriculture and automotive sectors with a mission to feed Zambia and fuel mobility.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="font-heading text-xl font-bold">Vision</h2>
          <p className="mt-2 text-gray-700">
            Zambia&apos;s leading agro-industrial producer and the most trusted automotive platform in Southern Africa.
          </p>
        </article>
        <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="font-heading text-xl font-bold">Mission</h2>
          <p className="mt-2 text-gray-700">
            To feed Zambia, fuel mobility, and build generational wealth through African enterprise.
          </p>
        </article>
      </section>
    </main>
  )
}
