import Link from "next/link"
import { ArrowRight, Coffee, Truck, Leaf } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="flex items-center justify-between p-6 lg:px-12">
        <Link href="/" className="text-2xl font-bold">
          SABBATICAL
        </Link>
        <div className="flex items-center gap-8">
          <Link href="/order" className="hover:text-blue-400 transition-colors">
            Order
          </Link>
          <Link href="/wholesale" className="hover:text-blue-400 transition-colors">
            Wholesale
          </Link>
          <Button variant="outline" className="border-white text-white hover:bg-white hover:text-black bg-transparent">
            Cart (0)
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-6 lg:px-12 py-20 lg:py-32">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-6xl lg:text-8xl font-black leading-tight mb-8">
            WHOLESALE COFFEE
            <br />
            <span className="text-blue-400">THAT NEVER</span>
            <br />
            RESTS.
          </h1>
          <p className="text-xl lg:text-2xl mb-12 max-w-2xl">
            <span className="text-blue-400 font-bold">Roasted weekly. Shipped same day. No middlemen.</span>
          </p>
          <Link href="/order">
            <Button className="bg-blue-400 hover:bg-blue-500 text-black text-lg px-8 py-4 h-auto font-bold">
              Shop Beans <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Animated Stats */}
      <section className="px-6 lg:px-12 py-20 border-t border-gray-800">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="text-5xl lg:text-6xl font-black text-blue-400 mb-4">48</div>
              <div className="text-xl font-bold">HOUR SHIP GUARANTEE</div>
            </div>
            <div className="text-center">
              <div className="text-5xl lg:text-6xl font-black text-blue-400 mb-4">4</div>
              <div className="text-xl font-bold">SIGNATURE ROASTS</div>
            </div>
            <div className="text-center">
              <div className="text-5xl lg:text-6xl font-black text-blue-400 mb-4">27</div>
              <div className="text-xl font-bold">PARTNER CAFES</div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="px-6 lg:px-12 py-20 bg-white text-black">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl lg:text-5xl font-black mb-16 text-center">
            WHY CHOOSE <span className="text-blue-400">SABBATICAL</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 border-2 border-black hover:bg-black hover:text-white transition-all duration-300">
              <Leaf className="h-16 w-16 mx-auto mb-6 text-blue-400" />
              <h3 className="text-2xl font-bold mb-4">SUSTAINABLE</h3>
              <p className="text-lg">
                Direct trade partnerships with farmers who share our commitment to quality and sustainability.
              </p>
            </div>
            <div className="text-center p-8 border-2 border-black hover:bg-black hover:text-white transition-all duration-300">
              <Truck className="h-16 w-16 mx-auto mb-6 text-blue-400" />
              <h3 className="text-2xl font-bold mb-4">SUBSCRIPTION READY</h3>
              <p className="text-lg">Flexible delivery schedules that keep your cafe stocked without the hassle.</p>
            </div>
            <div className="text-center p-8 border-2 border-black hover:bg-black hover:text-white transition-all duration-300">
              <Coffee className="h-16 w-16 mx-auto mb-6 text-blue-400" />
              <h3 className="text-2xl font-bold mb-4">SMALL-BATCH</h3>
              <p className="text-lg">
                Every roast is carefully crafted in small batches to ensure peak flavor and freshness.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 lg:px-12 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl lg:text-5xl font-black mb-8">
            READY TO <span className="text-blue-400">ELEVATE</span> YOUR CAFE?
          </h2>
          <p className="text-xl mb-12 max-w-2xl mx-auto">
            Join 27 partner cafes who trust Sabbatical Coffee for their daily roasts.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/order">
              <Button className="bg-blue-400 hover:bg-blue-500 text-black text-lg px-8 py-4 h-auto font-bold">
                Shop Beans <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/wholesale">
              <Button
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-black text-lg px-8 py-4 h-auto font-bold bg-transparent"
              >
                Wholesale Inquiry
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 px-6 lg:px-12 py-12">
        <div className="max-w-6xl mx-auto text-center">
          <div className="text-2xl font-bold mb-4">SABBATICAL COFFEE</div>
          <p className="text-gray-400">Wholesale coffee that never rests.</p>
        </div>
      </footer>
    </div>
  )
}
