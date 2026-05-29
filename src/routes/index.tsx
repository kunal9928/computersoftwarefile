import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'
import { getSoftwares } from '../server/software.functions'
import type { Software } from '../../db/schema'

export const Route = createFileRoute('/')({
  loader: async () => {
    const softwares = await getSoftwares()
    return { softwares }
  },
  head: () => ({
    meta: [
      { title: 'SoftDrop - Free Software Downloads' },
      {
        name: 'description',
        content:
          'Safe aur verified software free download karein. Windows, Mac, Linux ke liye best software yahan milega.',
      },
    ],
  }),
  component: HomePage,
})

const CATEGORIES = ['All', 'Utility', 'Graphics', 'Development', 'Security', 'Media', 'Education', 'Games', 'Other']

function formatSize(bytes: number) {
  if (!bytes) return 'N/A'
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(1)} MB`
  return `${(bytes / 1024 / 1024 / 1024).toFixed(1)} GB`
}

function SoftwareCard({ software }: { software: Software }) {
  const initials = software.name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  const colors = [
    'from-blue-500 to-cyan-500',
    'from-purple-500 to-pink-500',
    'from-green-500 to-emerald-500',
    'from-orange-500 to-red-500',
    'from-yellow-500 to-orange-500',
    'from-teal-500 to-blue-500',
  ]
  const color = colors[software.id % colors.length]

  return (
    <Link
      to="/software/$id"
      params={{ id: String(software.id) }}
      className="group bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-200 flex flex-col gap-4"
    >
      <div className="flex items-start gap-4">
        <div
          className={`w-14 h-14 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center text-white font-bold text-xl flex-shrink-0`}
        >
          {initials}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-white font-semibold text-lg group-hover:text-blue-400 transition-colors truncate">
            {software.name}
          </h3>
          <p className="text-gray-500 text-sm mt-0.5">v{software.version}</p>
        </div>
      </div>

      <p className="text-gray-400 text-sm leading-relaxed line-clamp-2">{software.description}</p>

      <div className="flex items-center justify-between mt-auto">
        <div className="flex items-center gap-3 text-xs text-gray-500">
          <span className="bg-gray-800 px-2 py-1 rounded-md">{software.category}</span>
          <span>{formatSize(software.fileSize)}</span>
        </div>
        <div className="flex items-center gap-1 text-xs text-gray-500">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
            />
          </svg>
          {software.downloadCount.toLocaleString()}
        </div>
      </div>
    </Link>
  )
}

function HomePage() {
  const { softwares } = Route.useLoaderData()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  const filtered = softwares.filter((s) => {
    const matchSearch =
      !search ||
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.description.toLowerCase().includes(search.toLowerCase())
    const matchCat = category === 'All' || s.category === category
    return matchSearch && matchCat
  })

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-950/80 backdrop-blur sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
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
          <Link
            to="/admin"
            className="text-gray-400 hover:text-white text-sm transition-colors flex items-center gap-1"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
              />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Admin
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="py-16 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Free Software{' '}
          <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Downloads</span>
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-8">
          Safe aur verified software download karein. Koi registration nahi, koi hidden charge nahi.
        </p>

        {/* Search */}
        <div className="max-w-xl mx-auto relative">
          <svg
            className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0"
            />
          </svg>
          <input
            type="text"
            placeholder="Software dhundein..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-gray-900 border border-gray-700 rounded-xl pl-12 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>
      </section>

      {/* Categories */}
      <div className="max-w-7xl mx-auto px-4 mb-8">
        <div className="flex gap-2 flex-wrap">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                category === cat
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Software Grid */}
      <main className="max-w-7xl mx-auto px-4 pb-16">
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">📦</div>
            <p className="text-gray-400 text-lg">
              {softwares.length === 0
                ? 'Abhi koi software upload nahi hua. Admin panel se software upload karein.'
                : 'Koi software nahi mila. Kuch aur search karein.'}
            </p>
            {softwares.length === 0 && (
              <Link
                to="/admin"
                className="mt-6 inline-block bg-blue-500 hover:bg-blue-600 text-white px-6 py-2.5 rounded-lg font-medium transition-colors"
              >
                Admin Panel
              </Link>
            )}
          </div>
        ) : (
          <>
            <p className="text-gray-500 text-sm mb-6">{filtered.length} software mila</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filtered.map((software) => (
                <SoftwareCard key={software.id} software={software} />
              ))}
            </div>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8 text-center text-gray-600 text-sm">
        <p>© {new Date().getFullYear()} SoftDrop — Free Software Downloads</p>
      </footer>
    </div>
  )
}
