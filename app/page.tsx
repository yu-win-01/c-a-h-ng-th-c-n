'use client'

import Sidebar from '@/components/sidebar'
import HeaderBanner from '@/components/header-banner'

export default function Home() {
  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <div className="w-72 flex-shrink-0">
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="flex-1 pl-0 md:pl-0">
        {/* Hero Banner */}
        <HeaderBanner 
          title="S&L's Diner"
          subtitle="the first and only AMERICAN DINER style restaurant in Hanoi"
        />

        {/* Welcome Section */}
        <section className="max-w-6xl mx-auto px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left - Welcome text */}
            <div>
              <h2 className="text-3xl font-bold text-primary mb-6" style={{ fontFamily: 'Courier Prime, monospace' }}>
                Welcome to S&L's Diner
              </h2>
              <p className="text-lg text-secondary leading-relaxed mb-6">
                Experience authentic American diner culture in the heart of Hanoi. From classic burgers to hearty breakfasts, every meal is crafted with passion and served with a smile.
              </p>
              <div className="flex gap-4">
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2">5/2019</div>
                  <p className="text-sm text-secondary">Established</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2">100+</div>
                  <p className="text-sm text-secondary">Menu Items</p>
                </div>
              </div>
            </div>

            {/* Right - Feature images gallery */}
            <div className="space-y-4">
              <div className="h-48 bg-secondary rounded-lg overflow-hidden border-4 border-primary flex items-center justify-center">
                <div className="text-center">
                  <div className="text-white text-2xl font-bold mb-2">Photo Gallery</div>
                  <div className="text-white/70 text-sm">Coming Soon</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="h-32 bg-primary rounded-lg border-4 border-secondary flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-white font-bold">12/2016</div>
                  </div>
                </div>
                <div className="h-32 bg-secondary rounded-lg border-4 border-primary flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-white font-bold">Photos</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="bg-primary text-white py-12">
          <div className="max-w-6xl mx-auto px-8">
            <h2 className="text-4xl font-bold mb-8 text-center" style={{ fontFamily: 'Courier Prime, monospace' }}>
              Why S&L's Diner?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-5xl mb-4">🍔</div>
                <h3 className="text-xl font-bold mb-2">Authentic Recipes</h3>
                <p className="text-white/90">Traditional American diner classics prepared with premium ingredients</p>
              </div>
              <div>
                <div className="text-5xl mb-4">👨‍🍳</div>
                <h3 className="text-xl font-bold mb-2">Expert Chefs</h3>
                <p className="text-white/90">Experienced culinary team dedicated to quality and taste</p>
              </div>
              <div>
                <div className="text-5xl mb-4">✨</div>
                <h3 className="text-xl font-bold mb-2">Great Atmosphere</h3>
                <p className="text-white/90">Retro American ambiance perfect for any occasion</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section - EMPTY PLACEHOLDER FOR USER */}
        <section className="max-w-6xl mx-auto px-8 py-16">
          <div className="mb-12">
            <h2 className="text-4xl font-bold text-primary mb-12 text-center" style={{ fontFamily: 'Courier Prime, monospace' }}>
              Frequently Asked Questions
            </h2>

            <div className="space-y-6">
              {/* FAQ Item 1 - PLACEHOLDER */}
              <div className="border-l-4 border-primary bg-white p-6 rounded-r-lg">
                <h3 className="text-xl font-bold text-primary mb-2" style={{ fontFamily: 'Courier Prime, monospace' }}>
                  Question 1: [Your FAQ Title Here]
                </h3>
                <p className="text-secondary text-lg">
                  [Add your answer here - Customize your FAQ content]
                </p>
              </div>

              {/* FAQ Item 2 - PLACEHOLDER */}
              <div className="border-l-4 border-primary bg-white p-6 rounded-r-lg">
                <h3 className="text-xl font-bold text-primary mb-2" style={{ fontFamily: 'Courier Prime, monospace' }}>
                  Question 2: [Your FAQ Title Here]
                </h3>
                <p className="text-secondary text-lg">
                  [Add your answer here - Customize your FAQ content]
                </p>
              </div>

              {/* FAQ Item 3 - PLACEHOLDER */}
              <div className="border-l-4 border-primary bg-white p-6 rounded-r-lg">
                <h3 className="text-xl font-bold text-primary mb-2" style={{ fontFamily: 'Courier Prime, monospace' }}>
                  Question 3: [Your FAQ Title Here]
                </h3>
                <p className="text-secondary text-lg">
                  [Add your answer here - Customize your FAQ content]
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-primary text-white py-12 mt-16">
          <div className="max-w-6xl mx-auto px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              {/* Contact Info */}
              <div>
                <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Courier Prime, monospace' }}>Contact Us</h3>
                <div className="space-y-4">
                  <p>📍 24 Duong Thanh, Hoan Kiem, Ha Noi</p>
                  <p>📞 0243.710.0529</p>
                  <p>📍 109 Hoang Cau, Dong Da, Ha Noi</p>
                  <p>📞 0243.682.4198</p>
                  <p>✉️ Contact us: info@sldiner.com</p>
                </div>
              </div>

              {/* Newsletter */}
              <div>
                <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Courier Prime, monospace' }}>Stay up to date</h3>
                <div className="flex gap-2">
                  <input 
                    type="email" 
                    placeholder="Enter Phone number/ Email" 
                    className="flex-1 px-4 py-2 text-secondary rounded border-2 border-white"
                  />
                  <button className="bg-white text-primary font-bold px-6 py-2 rounded hover:bg-background transition">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom Footer */}
            <div className="border-t border-white/30 pt-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
              <div>
                <h4 className="font-bold mb-2">CÔNG TY TNHH SLZ VIỆT NAM</h4>
                <p className="text-white/70 text-xs">Bio nhi: số 1 M4, phố Khuất Duy Tiến, phương Thanh Xuân Bắc, quận Thanh Xuân, thành phố Hà Nội</p>
              </div>
              <div>
                <h4 className="font-bold mb-2">CHÍNH SÁCH VÀ QUY ĐỊNH</h4>
                <ul className="text-white/70 text-xs space-y-1">
                  <li>Chính sách và quy định chung</li>
                  <li>Chính sách thanh toán</li>
                  <li>Chính sách bảo mật</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-2">DỊCH VỤ KHÁCH HÀNG</h4>
                <ul className="text-white/70 text-xs space-y-1">
                  <li>Chính sách giao hàng</li>
                  <li>Chính sách đổi trả và hoàn tiền</li>
                </ul>
              </div>
            </div>

            <div className="text-center text-white/70 text-xs mt-8">
              <p>GIẤY CHỨNG NHẬN ĐKKD: Số 0108167042 do Sở Kế hoạch và Đầu tư thành phố Hà Nội cấp ngày 21/02/2018</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
