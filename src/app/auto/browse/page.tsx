import AutoBrowseClient from './view'

export default function AutoBrowsePage({
  searchParams,
}: {
  searchParams?: { q?: string }
}) {
  return <AutoBrowseClient initialQuery={searchParams?.q ?? ''} />
}
