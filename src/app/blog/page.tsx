import Image from 'next/image'
import Link from 'next/link'

import { blogPosts } from '@/lib/data'

export default function BlogPage() {
  return (
    <main className="mx-auto max-w-7xl space-y-7 px-4 py-8 sm:px-6 lg:px-8">
      <section className="rounded-2xl bg-white p-6 shadow-soft">
        <h1 className="font-heading text-3xl font-bold">Chiseche Blog and News</h1>
        <p className="mt-2 text-gray-700">
          Farming insights, car buying guidance, market updates, and company development stories.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {blogPosts.map((post) => (
          <article key={post.id} className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="relative aspect-[16/10]">
              <Image src={post.coverImage} alt={post.title} fill className="object-cover" />
            </div>
            <div className="space-y-2 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-blue">{post.category.replace('_', ' ')}</p>
              <h2 className="font-heading text-xl font-bold text-zambia-black">{post.title}</h2>
              <p className="text-sm text-gray-600">{post.excerpt}</p>
              <p className="text-xs text-gray-500">{new Date(post.publishedAt).toLocaleDateString()}</p>
              <Link href="#" className="text-sm font-semibold text-brand-blue">
                Read article
              </Link>
            </div>
          </article>
        ))}
      </section>
    </main>
  )
}
