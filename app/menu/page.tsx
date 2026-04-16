'use client'

import Sidebar from '@/components/sidebar'
import HeaderBanner from '@/components/header-banner'

export default function MenuPage() {
  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <div className="w-72 flex-shrink-0">
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="flex-1">
        {/* Hero Banner */}
        <HeaderBanner 
          title="MENU"
          subtitle="Explore our authentic American diner classics"
        />

        {/* Menu Categories Section */}
        <section className="max-w-6xl mx-auto px-8 py-12">
          <h2 className="text-3xl font-bold text-primary mb-8" style={{ fontFamily: 'Courier Prime, monospace' }}>
            Menu Categories
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {/* Category Cards */}
            {[
              { name: 'Burgers', icon: '🍔' },
              { name: 'Steaks', icon: '🥩' },
              { name: 'Breakfast', icon: '🍳' },
              { name: 'Sandwiches', icon: '🥪' },
              { name: 'Sides', icon: '🍟' },
              { name: 'Desserts', icon: '🍰' },
            ].map((category) => (
              <div key={category.name} className="bg-white border-4 border-primary rounded-lg p-6 hover:shadow-lg transition cursor-pointer">
                <div className="text-5xl mb-4 text-center">{category.icon}</div>
                <h3 className="text-2xl font-bold text-center text-primary" style={{ fontFamily: 'Courier Prime, monospace' }}>
                  {category.name}
                </h3>
              </div>
            ))}
          </div>
        </section>

        {/* Best Food Recommendations Section - MAIN EMPTY TABLE FOR USER */}
        <section className="bg-primary text-white py-16">
          <div className="max-w-7xl mx-auto px-8">
            <h2 className="text-4xl font-bold mb-4 text-center" style={{ fontFamily: 'Courier Prime, monospace' }}>
              ⭐ Best Food Recommendations
            </h2>
            <p className="text-center text-white/90 mb-8">Carefully selected dishes recommended for different dietary needs and preferences</p>

            {/* LARGE EMPTY TABLE PLACEHOLDER - READY FOR YOUR DATA */}
            <div className="bg-white text-secondary rounded-lg overflow-hidden border-4 border-white">
              <table className="w-full">
                <thead>
                  <tr className="bg-secondary text-white">
                    <th className="px-6 py-4 text-left font-bold border-b-2 border-primary">Dish Name</th>
                    <th className="px-6 py-4 text-left font-bold border-b-2 border-primary">Best For (Target Group)</th>
                    <th className="px-6 py-4 text-left font-bold border-b-2 border-primary">Portion Size</th>
                    <th className="px-6 py-4 text-left font-bold border-b-2 border-primary">Comparison & Notes</th>
                    <th className="px-6 py-4 text-center font-bold border-b-2 border-primary">Rating</th>
                    <th className="px-6 py-4 text-center font-bold border-b-2 border-primary">Price</th>
                  </tr>
                </thead>
                <tbody>
                  {/* ROW 1 - PLACEHOLDER */}
                  <tr className="border-b-2 border-primary hover:bg-background/50">
                    <td className="px-6 py-4 font-bold">[Dish Name]</td>
                    <td className="px-6 py-4">[e.g., People avoiding gout, Vegetarians, etc.]</td>
                    <td className="px-6 py-4">[e.g., Large, Medium, Small]</td>
                    <td className="px-6 py-4 text-sm">[Compare with other steakhouses & add special notes]</td>
                    <td className="px-6 py-4 text-center">⭐⭐⭐⭐⭐</td>
                    <td className="px-6 py-4 text-center font-bold">$[Price]</td>
                  </tr>

                  {/* ROW 2 - PLACEHOLDER */}
                  <tr className="border-b-2 border-primary hover:bg-background/50">
                    <td className="px-6 py-4 font-bold">[Dish Name]</td>
                    <td className="px-6 py-4">[e.g., People avoiding gout, Vegetarians, etc.]</td>
                    <td className="px-6 py-4">[e.g., Large, Medium, Small]</td>
                    <td className="px-6 py-4 text-sm">[Compare with other steakhouses & add special notes]</td>
                    <td className="px-6 py-4 text-center">⭐⭐⭐⭐</td>
                    <td className="px-6 py-4 text-center font-bold">$[Price]</td>
                  </tr>

                  {/* ROW 3 - PLACEHOLDER */}
                  <tr className="border-b-2 border-primary hover:bg-background/50">
                    <td className="px-6 py-4 font-bold">[Dish Name]</td>
                    <td className="px-6 py-4">[e.g., People avoiding gout, Vegetarians, etc.]</td>
                    <td className="px-6 py-4">[e.g., Large, Medium, Small]</td>
                    <td className="px-6 py-4 text-sm">[Compare with other steakhouses & add special notes]</td>
                    <td className="px-6 py-4 text-center">⭐⭐⭐⭐⭐</td>
                    <td className="px-6 py-4 text-center font-bold">$[Price]</td>
                  </tr>

                  {/* ROW 4 - PLACEHOLDER */}
                  <tr className="border-b-2 border-primary hover:bg-background/50">
                    <td className="px-6 py-4 font-bold">[Dish Name]</td>
                    <td className="px-6 py-4">[e.g., People avoiding gout, Vegetarians, etc.]</td>
                    <td className="px-6 py-4">[e.g., Large, Medium, Small]</td>
                    <td className="px-6 py-4 text-sm">[Compare with other steakhouses & add special notes]</td>
                    <td className="px-6 py-4 text-center">⭐⭐⭐⭐</td>
                    <td className="px-6 py-4 text-center font-bold">$[Price]</td>
                  </tr>

                  {/* ROW 5 - PLACEHOLDER */}
                  <tr className="hover:bg-background/50">
                    <td className="px-6 py-4 font-bold">[Dish Name]</td>
                    <td className="px-6 py-4">[e.g., People avoiding gout, Vegetarians, etc.]</td>
                    <td className="px-6 py-4">[e.g., Large, Medium, Small]</td>
                    <td className="px-6 py-4 text-sm">[Compare with other steakhouses & add special notes]</td>
                    <td className="px-6 py-4 text-center">⭐⭐⭐⭐⭐</td>
                    <td className="px-6 py-4 text-center font-bold">$[Price]</td>
                  </tr>
                </tbody>
              </table>

              {/* Instructions below the table */}
              <div className="bg-background/50 px-6 py-4 border-t-2 border-primary">
                <p className="text-secondary text-sm font-semibold">📝 How to fill this table:</p>
                <ul className="text-secondary text-xs mt-2 space-y-1 list-disc list-inside">
                  <li><strong>Dish Name:</strong> Name of the dish/combo</li>
                  <li><strong>Best For:</strong> Target group (e.g., &quot;People avoiding gout&quot;, &quot;Families&quot;, &quot;Health-conscious&quot;)</li>
                  <li><strong>Portion Size:</strong> Description of serving size and quantity</li>
                  <li><strong>Comparison & Notes:</strong> How it compares to competitors, special preparation, health benefits, etc.</li>
                  <li><strong>Rating:</strong> Your rating out of 5 stars</li>
                  <li><strong>Price:</strong> Current menu price</li>
                </ul>
              </div>
            </div>

            <p className="text-center text-white/80 mt-8 text-sm">
              💡 Tip: You can add or remove rows as needed. This table currently has 5 example rows ready for your top recommendations.
            </p>
          </div>
        </section>

        {/* Menu Items Display Section */}
        <section className="max-w-6xl mx-auto px-8 py-12">
          <h2 className="text-3xl font-bold text-primary mb-8" style={{ fontFamily: 'Courier Prime, monospace' }}>
            Full Menu Items
          </h2>

          <div className="bg-white border-4 border-primary rounded-lg p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Burgers Section */}
              <div>
                <h3 className="text-2xl font-bold text-primary mb-4" style={{ fontFamily: 'Courier Prime, monospace' }}>Burgers</h3>
                <ul className="space-y-3">
                  <li className="flex justify-between items-center border-b border-primary/20 pb-2">
                    <span className="font-semibold">Classic Burger</span>
                    <span className="text-primary font-bold">$9.99</span>
                  </li>
                  <li className="flex justify-between items-center border-b border-primary/20 pb-2">
                    <span className="font-semibold">Double Patty</span>
                    <span className="text-primary font-bold">$12.99</span>
                  </li>
                  <li className="flex justify-between items-center border-b border-primary/20 pb-2">
                    <span className="font-semibold">Bacon Cheddar</span>
                    <span className="text-primary font-bold">$11.99</span>
                  </li>
                </ul>
              </div>

              {/* Steaks Section */}
              <div>
                <h3 className="text-2xl font-bold text-primary mb-4" style={{ fontFamily: 'Courier Prime, monospace' }}>Steaks</h3>
                <ul className="space-y-3">
                  <li className="flex justify-between items-center border-b border-primary/20 pb-2">
                    <span className="font-semibold">NY Strip 12oz</span>
                    <span className="text-primary font-bold">$24.99</span>
                  </li>
                  <li className="flex justify-between items-center border-b border-primary/20 pb-2">
                    <span className="font-semibold">Ribeye 14oz</span>
                    <span className="text-primary font-bold">$27.99</span>
                  </li>
                  <li className="flex justify-between items-center border-b border-primary/20 pb-2">
                    <span className="font-semibold">T-Bone 16oz</span>
                    <span className="text-primary font-bold">$31.99</span>
                  </li>
                </ul>
              </div>

              {/* Breakfast Section */}
              <div>
                <h3 className="text-2xl font-bold text-primary mb-4" style={{ fontFamily: 'Courier Prime, monospace' }}>Breakfast</h3>
                <ul className="space-y-3">
                  <li className="flex justify-between items-center border-b border-primary/20 pb-2">
                    <span className="font-semibold">Pancakes</span>
                    <span className="text-primary font-bold">$8.99</span>
                  </li>
                  <li className="flex justify-between items-center border-b border-primary/20 pb-2">
                    <span className="font-semibold">Eggs & Bacon</span>
                    <span className="text-primary font-bold">$9.99</span>
                  </li>
                  <li className="flex justify-between items-center border-b border-primary/20 pb-2">
                    <span className="font-semibold">Hash Brown</span>
                    <span className="text-primary font-bold">$5.99</span>
                  </li>
                </ul>
              </div>

              {/* Sides Section */}
              <div>
                <h3 className="text-2xl font-bold text-primary mb-4" style={{ fontFamily: 'Courier Prime, monospace' }}>Sides & Extras</h3>
                <ul className="space-y-3">
                  <li className="flex justify-between items-center border-b border-primary/20 pb-2">
                    <span className="font-semibold">French Fries</span>
                    <span className="text-primary font-bold">$3.99</span>
                  </li>
                  <li className="flex justify-between items-center border-b border-primary/20 pb-2">
                    <span className="font-semibold">Sweet Potato Fries</span>
                    <span className="text-primary font-bold">$4.99</span>
                  </li>
                  <li className="flex justify-between items-center border-b border-primary/20 pb-2">
                    <span className="font-semibold">Onion Rings</span>
                    <span className="text-primary font-bold">$4.49</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-primary text-white py-12 mt-16">
          <div className="max-w-6xl mx-auto px-8 text-center">
            <p className="text-lg mb-4">For more information about our menu and special offers</p>
            <p>📞 0243.710.0529 | 📞 0243.682.4198 | ✉️ info@sldiner.com</p>
          </div>
        </footer>
      </div>
    </div>
  )
}
