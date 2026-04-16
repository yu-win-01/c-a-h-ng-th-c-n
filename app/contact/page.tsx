'use client'

import Sidebar from '@/components/sidebar'
import HeaderBanner from '@/components/header-banner'

export default function ContactPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <div className="w-72 flex-shrink-0">
        <Sidebar />
      </div>

      <div className="flex-1">
        <HeaderBanner 
          title="CONTACT US"
          subtitle="Get in touch with S&L's Diner"
        />

        <section className="max-w-4xl mx-auto px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white border-4 border-primary rounded-lg p-8">
              <h3 className="text-2xl font-bold text-primary mb-6" style={{ fontFamily: 'Courier Prime, monospace' }}>
                Location 1
              </h3>
              <div className="space-y-4 text-secondary">
                <p className="font-semibold">📍 Address</p>
                <p>24 Duong Thanh, Hoan Kiem, Ha Noi</p>
                <p className="font-semibold mt-4">📞 Phone</p>
                <p>0243.710.0529</p>
                <p className="font-semibold mt-4">⏰ Hours</p>
                <p>11:00 AM - 10:00 PM Everyday</p>
              </div>
            </div>

            <div className="bg-white border-4 border-primary rounded-lg p-8">
              <h3 className="text-2xl font-bold text-primary mb-6" style={{ fontFamily: 'Courier Prime, monospace' }}>
                Location 2
              </h3>
              <div className="space-y-4 text-secondary">
                <p className="font-semibold">📍 Address</p>
                <p>109 Hoang Cau, Dong Da, Ha Noi</p>
                <p className="font-semibold mt-4">📞 Phone</p>
                <p>0243.682.4198</p>
                <p className="font-semibold mt-4">⏰ Hours</p>
                <p>11:00 AM - 10:00 PM Everyday</p>
              </div>
            </div>
          </div>

          <div className="bg-primary text-white rounded-lg p-8 mt-8">
            <h3 className="text-2xl font-bold mb-6 text-center" style={{ fontFamily: 'Courier Prime, monospace' }}>
              Email Us
            </h3>
            <p className="text-center text-lg">✉️ info@sldiner.com</p>
          </div>
        </section>

        <footer className="bg-primary text-white py-12 mt-16 text-center">
          <p>© S&L's Diner - Real American Family Diner</p>
        </footer>
      </div>
    </div>
  )
}
