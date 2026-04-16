'use client'

import Sidebar from '@/components/sidebar'
import HeaderBanner from '@/components/header-banner'

export default function OrderPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <div className="w-72 flex-shrink-0">
        <Sidebar />
      </div>

      <div className="flex-1">
        <HeaderBanner 
          title="ORDER"
          subtitle="Place your food order online"
        />

        <section className="max-w-4xl mx-auto px-8 py-16">
          <div className="bg-white border-4 border-primary rounded-lg p-12 text-center">
            <div className="text-6xl mb-6">🍽️</div>
            <h2 className="text-4xl font-bold text-primary mb-4" style={{ fontFamily: 'Courier Prime, monospace' }}>
              Coming Soon
            </h2>
            <p className="text-secondary text-xl mb-8">
              Our online ordering system is under development. Order through phone or visit us in person.
            </p>
            <div className="space-y-4">
              <p className="text-lg font-semibold text-primary">📞 Call to order:</p>
              <p className="text-secondary">Location 1: 0243.710.0529</p>
              <p className="text-secondary">Location 2: 0243.682.4198</p>
            </div>
          </div>
        </section>

        <footer className="bg-primary text-white py-12 mt-16 text-center">
          <p>© S&L's Diner - Real American Family Diner</p>
        </footer>
      </div>
    </div>
  )
}
