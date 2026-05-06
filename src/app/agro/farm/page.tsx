import Image from 'next/image'

export default function AgroFarmPage() {
  return (
    <main className="mx-auto max-w-7xl space-y-7 px-4 py-8 sm:px-6 lg:px-8">
      <section className="rounded-2xl bg-white p-6 shadow-soft">
        <h1 className="font-heading text-3xl font-bold text-zambia-black">Our Farm Story</h1>
        <p className="mt-2 max-w-3xl text-gray-700">
          Chiseche Agro combines poultry, livestock, aquaculture, crops, orchard, and forestry programs in a unified production model for food security and reliable supply.
        </p>
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        {['/images/agro/maize.jpg', '/images/agro/soya.jpg', '/images/agro/sunflower.jpg', '/images/agro/tilapia-ponds.jpg'].map((image) => (
          <div key={image} className="relative aspect-[16/10] overflow-hidden rounded-xl border border-gray-200">
            <Image src={image} alt="Chiseche farm operations" fill className="object-cover" />
          </div>
        ))}
      </section>

      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <h2 className="font-heading text-xl font-bold">Lusaka operations map</h2>
        <div className="mt-3 aspect-[16/8] overflow-hidden rounded-lg border border-gray-200">
          <iframe title="Lusaka map" src="https://maps.google.com/maps?q=Lusaka%20Zambia&t=&z=10&ie=UTF8&iwloc=&output=embed" className="h-full w-full" loading="lazy" />
        </div>
      </section>
    </main>
  )
}
