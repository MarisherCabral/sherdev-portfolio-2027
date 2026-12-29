// Root layout (wraps every page: fonts, tab title, global styles)

import { Source_Sans_3 } from 'next/font/google'
import LogoLoader from '@/components/ui/LogoLoader'
import { site } from '@/content/site'
import './globals.css'
import 'lenis/dist/lenis.css'

const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  variable: '--font-source-sans',
  display: 'swap',
})

export const metadata = {
  title: site.title,
  description: site.description,
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sourceSans.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "try{document.documentElement.dataset.theme=localStorage.getItem('theme')||'light'}catch(e){}",
          }}
        />
      </head>
      <body>
        <LogoLoader className="loader-intro" />
        {children}
      </body>
    </html>
  )
}
