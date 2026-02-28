'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X, Sparkles } from 'lucide-react'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Navigation */}
      <div className="fixed top-0 w-full z-40 border-b border-border/50 backdrop-blur-md bg-background/80 md:hidden">
        <div className="px-4 h-16 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-foreground" />
            </div>
            <span className="font-bold">PresentAI</span>
          </Link>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-card rounded-lg"
          >
            {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Sidebar */}
      <div
        className={`fixed left-0 top-16 md:top-0 h-screen w-64 border-r border-border/50 bg-card/50 backdrop-blur-sm transition-transform duration-300 transform md:transform-none md:relative md:translate-x-0 z-30 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-full overflow-y-auto">
          {/* Desktop Logo */}
          <div className="hidden md:flex items-center gap-2 p-6 border-b border-border/50">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-foreground" />
            </div>
            <span className="font-bold text-lg">PresentAI</span>
          </div>

          {/* Navigation */}
          <nav className="p-4 space-y-2">
            <Link
              href="/dashboard"
              className="block px-4 py-2 rounded-lg hover:bg-card transition-colors text-sm"
              onClick={() => setSidebarOpen(false)}
            >
              My Presentations
            </Link>
            <Link
              href="/dashboard/new"
              className="block px-4 py-2 rounded-lg bg-accent text-accent-foreground hover:bg-accent/90 transition-colors text-sm font-medium"
              onClick={() => setSidebarOpen(false)}
            >
              Create New
            </Link>
            <Link
              href="/dashboard/settings"
              className="block px-4 py-2 rounded-lg hover:bg-card transition-colors text-sm"
              onClick={() => setSidebarOpen(false)}
            >
              Settings
            </Link>
          </nav>

          {/* Footer */}
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-border/50 space-y-2">
            <button className="w-full px-4 py-2 rounded-lg border border-border/50 text-sm hover:bg-card transition-colors">
              Sign Out
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="md:flex-1 pt-16 md:pt-0">
        {/* Desktop Header */}
        <header className="hidden md:block sticky top-0 z-20 border-b border-border/50 backdrop-blur-md bg-background/80">
          <div className="px-8 h-16 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Dashboard</h2>
            <div className="flex items-center gap-4">
              <button className="px-4 py-2 rounded-lg border border-border/50 text-sm hover:bg-card transition-colors">
                Profile
              </button>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-4 md:p-8">
          {children}
        </div>
      </main>

      {/* Mobile overlay when sidebar is open */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  )
}
