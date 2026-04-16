'use client'

import Sidebar from '@/components/sidebar'
import HeaderBanner from '@/components/header-banner'

export default function MorePage() {
  return (
    <div className="flex min-h-screen bg-background">
      <div className="w-72 flex-shrink-0">
        <Sidebar />
      </div>

      <div className="flex-1">
        <HeaderBanner 
          title="MORE"
          subtitle="Additional information coming soon"
        />

        <section className="max-w-4xl mx-auto px-8 py-16">
          <div className="bg-white border-4 border-primary rounded-lg p-12 text-center">
            <div className="text-6xl mb-6">🎯</div>
            <h2 className="text-4xl font-bold text-primary mb-4" style={{ fontFamily: 'Courier Prime, monospace' }}>
              More Coming Soon
            </h2>
            <p className="text-secondary text-xl">
              Stay tuned for more exciting content and features from S&L's Diner.
            </p>
          </div>
        </section>

        <footer className="bg-primary text-white py-12 mt-16 text-center">
          <p>© S&L's Diner - Real American Family Diner</p>
        </footer>
      </div>
    </div>
  )
}
