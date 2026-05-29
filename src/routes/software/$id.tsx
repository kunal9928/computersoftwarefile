import { createFileRoute, Link } from '@tanstack/react-router'
import { getSoftware } from '../../server/software.functions'

export const Route = createFileRoute('/software/$id')({
  loader: async ({ params }) => {
    const software = await getSoftware({ data: { id: parseInt(params.id) } })
    if (!software) throw new Error('Software not found')
    return { software }
  },
  head: ({ loaderData }) => {
    const name = loaderData?.software?.name || 'Software'
    const description = loaderData?.software?.description || ''
    return {
      meta: [
        { title: `${name} - SoftDrop Download` },
        { name: 'description', content: description || `${name} free download karein SoftDrop se.` },
        { property: 'og:title', content: `${name} Download - SoftDrop` },
        { property: 'og:description', content: description },
      ],
    }
  },
  component: SoftwareDetail,
})

function formatSize(bytes: number) {
  if (!bytes) return 'N/A'
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(1)} MB`
  return `${(bytes / 1024 / 1024 / 1024).toFixed(1)} GB`
}

function SoftwareDetail() {
  const { software } = Route.useLoaderData()

  const colors = [
    'from-blue-500 to-cyan-500',
    'from-purple-500 to-pink-500',
    'from-green-500 to-emerald-500',
    'from-orange-500 to-red-500',
    'from-yellow-500 to-orange-500',
    'from-teal-500 to-blue-500',
  ]
  const color = colors[software.id % colors.length]
  const initials = software.name
    .split(' ')
    .map((w: string) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-950/80 backdrop-blur sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
            </div>
            <span className="text-white font-bold text-xl">SoftDrop</span>
          </Link>
          <Link to="/" className="text-gray-400 hover:text-white text-sm transition-colors">
            ← Wapas jaayein
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8">
          {/* Top section */}
          <div className="flex flex-col sm:flex-row items-start gap-6 mb-8">
            <div
              className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center text-white font-bold text-3xl flex-shrink-0`}
            >
              {initials}
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h1 className="text-3xl font-bold text-white">{software.name}</h1>
                  <p className="text-gray-400 mt-1">Version {software.version}</p>
                </div>
                <span className="bg-blue-500/20 text-blue-400 border border-blue-500/30 px-3 py-1 rounded-full text-sm">
                  {software.category}
                </span>
              </div>
            </div>
          </div>

          {/* Description */}
          {software.description && (
            <div className="mb-8">
              <h2 className="text-white font-semibold text-lg mb-3">Software ke baare mein</h2>
              <p className="text-gray-400 leading-relaxed">{software.description}</p>
            </div>
          )}

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
            <div className="bg-gray-800 rounded-xl p-4 text-center">
              <div className="text-2xl font-bold text-white">{formatSize(software.fileSize)}</div>
              <div className="text-gray-500 text-sm mt-1">File Size</div>
            </div>
            <div className="bg-gray-800 rounded-xl p-4 text-center">
              <div className="text-2xl font-bold text-white">{software.downloadCount.toLocaleString()}</div>
              <div className="text-gray-500 text-sm mt-1">Downloads</div>
            </div>
            <div className="bg-gray-800 rounded-xl p-4 text-center col-span-2 sm:col-span-1">
              <div className="text-2xl font-bold text-white">{software.version}</div>
              <div className="text-gray-500 text-sm mt-1">Version</div>
            </div>
          </div>

          {/* File info */}
          <div className="bg-gray-800 rounded-xl p-4 mb-8 flex items-center gap-3">
            <svg className="w-8 h-8 text-gray-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            <div>
              <p className="text-white font-medium">{software.fileName}</p>
              <p className="text-gray-500 text-sm">{formatSize(software.fileSize)}</p>
            </div>
          </div>

          {/* Download Button */}
          <a
            href={`/api/download/${software.id}`}
            className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-200 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 text-lg"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
              />
            </svg>
            Free Download Karein
          </a>

          <p className="text-center text-gray-600 text-sm mt-4">
            100% safe • Koi registration nahi • Direct download
          </p>
        </div>
      </main>
    </div>
  )
}
