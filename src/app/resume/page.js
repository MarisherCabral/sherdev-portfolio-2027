// Resume preview with a download button

import Link from 'next/link'

export const metadata = { title: 'Resume | SherDev', description: 'Resume of Marisher Cabral' }

export default function Resume() {
  return (
    <main className="min-h-svh bg-page px-4 py-8 text-fg">
      <div className="mx-auto max-w-3xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/" className="underline">Back to home</Link>
          <a href="/resume.pdf" download="Marisher_Cabral_Resume.pdf" className="rounded-button bg-mustard px-6 py-3 font-bold text-[#190d25]">
            Download PDF
          </a>
        </div>
        <h1 className="sr-only">Marisher Cabral’s resume</h1>
        <img src="/resume-preview.png" alt="Preview of Marisher Cabral’s resume. Download the PDF to read it as text." className="mt-6 w-full rounded-lg bg-white shadow-2xl" />
      </div>
    </main>
  )
}
