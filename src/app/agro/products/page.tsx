import AgroProductsClient from './view'

export default function AgroProductsPage({
  searchParams,
}: {
  searchParams?: { q?: string }
}) {
  return <AgroProductsClient query={searchParams?.q ?? ''} />
}
