import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="grid min-h-svh place-content-center bg-page px-gutter text-center text-fg">
      <h1 className="type-h1 text-head">Page not found</h1>
      <Link href="/" className="mt-6 underline">Go to the home page</Link>
    </main>
  )
}
