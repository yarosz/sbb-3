"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ShoppingCart, ArrowLeft, Plus } from "lucide-react"

const products = [
  {
    id: 1,
    name: "THE LIGHT",
    description: "Bright, citrusy notes with floral undertones. Perfect for pour-over and drip brewing.",
    price: 24,
    image: "/placeholder.svg?height=400&width=400",
  },
  {
    id: 2,
    name: "THE BALANCE",
    description: "Medium roast with chocolate and caramel notes. Our most versatile blend.",
    price: 26,
    image: "/placeholder.svg?height=400&width=400",
  },
  {
    id: 3,
    name: "THE DARK",
    description: "Bold, smoky flavor with hints of dark chocolate. Ideal for espresso.",
    price: 28,
    image: "/placeholder.svg?height=400&width=400",
  },
  {
    id: 4,
    name: "THE SHOT",
    description: "Intense espresso blend with rich crema and lasting finish.",
    price: 30,
    image: "/placeholder.svg?height=400&width=400",
  },
]

export default function OrderPage() {
  const [orderType, setOrderType] = useState<"one-time" | "subscription">("one-time")
  const [cart, setCart] = useState<{ id: number; quantity: number }[]>([])
  const [showCartPopup, setShowCartPopup] = useState(false)

  const addToCart = (productId: number) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === productId)
      if (existing) {
        return prev.map((item) => (item.id === productId ? { ...item, quantity: item.quantity + 1 } : item))
      }
      return [...prev, { id: productId, quantity: 1 }]
    })
    setShowCartPopup(true)
    setTimeout(() => setShowCartPopup(false), 2000)
  }

  const cartTotal = cart.reduce((total, item) => {
    const product = products.find((p) => p.id === item.id)
    return total + (product?.price || 0) * item.quantity
  }, 0)

  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0)

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Navigation */}
      <nav className="flex items-center justify-between p-6 lg:px-12 border-b-2 border-black">
        <Link href="/" className="text-2xl font-bold">
          SABBATICAL
        </Link>
        <div className="flex items-center gap-8">
          <Link href="/" className="hover:text-blue-400 transition-colors flex items-center">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
          <Link href="/wholesale" className="hover:text-blue-400 transition-colors">
            Wholesale
          </Link>
          <Button className="bg-black text-white hover:bg-gray-800">
            <ShoppingCart className="mr-2 h-4 w-4" />
            Cart ({cartItemCount})
          </Button>
        </div>
      </nav>

      {/* Header */}
      <section className="px-6 lg:px-12 py-16 bg-black text-white">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl lg:text-6xl font-black mb-6">
            SHOP <span className="text-blue-400">PREMIUM</span> BEANS
          </h1>
          <p className="text-xl max-w-2xl mx-auto">
            Four signature roasts, each crafted to perfection. Choose your adventure.
          </p>
        </div>
      </section>

      {/* Order Type Tabs */}
      <section className="px-6 lg:px-12 py-8 border-b-2 border-black">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-center">
            <div className="flex border-2 border-black">
              <button
                onClick={() => setOrderType("one-time")}
                className={`px-8 py-4 text-lg font-bold transition-all ${
                  orderType === "one-time" ? "bg-black text-white" : "bg-white text-black hover:bg-gray-100"
                }`}
              >
                ONE-TIME ORDER
              </button>
              <button
                onClick={() => setOrderType("subscription")}
                className={`px-8 py-4 text-lg font-bold transition-all ${
                  orderType === "subscription" ? "bg-black text-white" : "bg-white text-black hover:bg-gray-100"
                }`}
              >
                SUBSCRIBE & SAVE 10%
              </button>
            </div>
          </div>
          {orderType === "subscription" && (
            <div className="text-center mt-4">
              <span className="bg-blue-400 text-black px-4 py-2 font-bold">SAVE 10% ON EVERY ORDER</span>
            </div>
          )}
        </div>
      </section>

      {/* Products Grid */}
      <section className="px-6 lg:px-12 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product) => {
              const finalPrice = orderType === "subscription" ? Math.round(product.price * 0.9) : product.price

              return (
                <div
                  key={product.id}
                  className="group border-2 border-black hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                >
                  <div className="aspect-square overflow-hidden">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      width={400}
                      height={400}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-black mb-3">{product.name}</h3>
                    <p className="text-gray-600 mb-4 min-h-[3rem]">{product.description}</p>
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-2xl font-bold">
                        ${finalPrice}
                        {orderType === "subscription" && (
                          <span className="text-sm text-gray-500 line-through ml-2">${product.price}</span>
                        )}
                      </div>
                    </div>
                    <Button
                      onClick={() => addToCart(product.id)}
                      className="w-full bg-blue-400 hover:bg-blue-500 text-black font-bold text-lg py-3 h-auto"
                    >
                      <Plus className="mr-2 h-5 w-5" />
                      ADD TO CART
                    </Button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Floating Cart Button */}
      {cartItemCount > 0 && (
        <div className="fixed bottom-8 right-8">
          <Button className="bg-black text-white hover:bg-gray-800 text-lg px-6 py-4 h-auto shadow-2xl">
            <ShoppingCart className="mr-2 h-5 w-5" />
            View Cart (${cartTotal})
          </Button>
        </div>
      )}

      {/* Cart Popup */}
      {showCartPopup && (
        <div className="fixed top-8 right-8 bg-blue-400 text-black p-4 font-bold shadow-2xl z-50 animate-in slide-in-from-right">
          ✓ Added to cart!
        </div>
      )}

      {/* Footer */}
      <footer className="border-t-2 border-black px-6 lg:px-12 py-12 bg-black text-white">
        <div className="max-w-6xl mx-auto text-center">
          <div className="text-2xl font-bold mb-4">SABBATICAL COFFEE</div>
          <p className="text-gray-400">Questions? Contact us for wholesale inquiries.</p>
        </div>
      </footer>
    </div>
  )
}
