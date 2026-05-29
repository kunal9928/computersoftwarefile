import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'SoftDrop - Free Software Downloads' },
      {
        name: 'description',
        content:
          'SoftDrop - Apna software free me download karein. Verified aur safe software collection.',
      },
      { name: 'robots', content: 'index, follow' },
      { property: 'og:type', content: 'website' },
      { property: 'og:title', content: 'SoftDrop - Free Software Downloads' },
      {
        property: 'og:description',
        content: 'Safe aur verified software free download karein.',
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="bg-gray-950 text-gray-100 min-h-screen">
        {children}
        <Scripts />
      </body>
    </html>
  )
}
