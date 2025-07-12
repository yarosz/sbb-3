"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, Mail, Phone, MapPin, Coffee, Users, Truck } from "lucide-react"

export default function WholesalePage() {
  const [formData, setFormData] = useState({
    businessName: "",
    contactName: "",
    email: "",
    phone: "",
    businessType: "",
    monthlyVolume: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
    alert("Thank you for your inquiry! We'll be in touch within 24 hours.")
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="flex items-center justify-between p-6 lg:px-12 border-b border-gray-800">
        <Link href="/" className="text-2xl font-bold">
          SABBATICAL
        </Link>
        <div className="flex items-center gap-8">
          <Link href="/" className="hover:text-blue-400 transition-colors flex items-center">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
          <Link href="/order" className="hover:text-blue-400 transition-colors">
            Order
          </Link>
          <Button variant="outline" className="border-white text-white hover:bg-white hover:text-black bg-transparent">
            Cart (0)
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-6 lg:px-12 py-20">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl lg:text-7xl font-black mb-8">
            WHOLESALE <span className="text-blue-400">PARTNERSHIPS</span>
          </h1>
          <p className="text-xl lg:text-2xl mb-12 max-w-3xl mx-auto">
            Join 27 cafes, restaurants, and businesses who trust Sabbatical Coffee for their daily roasts. Let's build
            something great together.
          </p>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="px-6 lg:px-12 py-20 bg-white text-black">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl lg:text-5xl font-black mb-16 text-center">
            WHOLESALE <span className="text-blue-400">BENEFITS</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8">
              <Coffee className="h-16 w-16 mx-auto mb-6 text-blue-400" />
              <h3 className="text-2xl font-bold mb-4">VOLUME PRICING</h3>
              <p className="text-lg">Competitive wholesale rates that scale with your business needs.</p>
            </div>
            <div className="text-center p-8">
              <Truck className="h-16 w-16 mx-auto mb-6 text-blue-400" />
              <h3 className="text-2xl font-bold mb-4">RELIABLE DELIVERY</h3>
              <p className="text-lg">Scheduled deliveries that keep your business stocked and running.</p>
            </div>
            <div className="text-center p-8">
              <Users className="h-16 w-16 mx-auto mb-6 text-blue-400" />
              <h3 className="text-2xl font-bold mb-4">DEDICATED SUPPORT</h3>
              <p className="text-lg">Personal account manager and barista training for your team.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="px-6 lg:px-12 py-20">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <h2 className="text-4xl font-black mb-8">
                GET IN <span className="text-blue-400">TOUCH</span>
              </h2>
              <p className="text-xl mb-8">
                Ready to partner with us? Fill out the form and we'll get back to you within 24 hours.
              </p>

              <div className="space-y-6">
                <div className="flex items-center">
                  <Mail className="h-6 w-6 text-blue-400 mr-4" />
                  <span className="text-lg">wholesale@sabbaticalcoffee.com</span>
                </div>
                <div className="flex items-center">
                  <Phone className="h-6 w-6 text-blue-400 mr-4" />
                  <span className="text-lg">(555) 123-BREW</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="h-6 w-6 text-blue-400 mr-4" />
                  <span className="text-lg">Portland, Oregon</span>
                </div>
              </div>

              <div className="mt-12">
                <h3 className="text-2xl font-bold mb-4">MINIMUM ORDERS</h3>
                <ul className="space-y-2 text-lg">
                  <li>• 5 lb minimum per roast</li>
                  <li>• 20 lb minimum total order</li>
                  <li>• Custom blends available</li>
                </ul>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white text-black p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold mb-2">BUSINESS NAME *</label>
                  <Input
                    name="businessName"
                    value={formData.businessName}
                    onChange={handleChange}
                    required
                    className="border-2 border-black focus:border-blue-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold mb-2">CONTACT NAME *</label>
                  <Input
                    name="contactName"
                    value={formData.contactName}
                    onChange={handleChange}
                    required
                    className="border-2 border-black focus:border-blue-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold mb-2">EMAIL *</label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="border-2 border-black focus:border-blue-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold mb-2">PHONE</label>
                  <Input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="border-2 border-black focus:border-blue-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold mb-2">BUSINESS TYPE *</label>
                  <select
                    name="businessType"
                    value={formData.businessType}
                    onChange={handleChange}
                    required
                    className="w-full p-3 border-2 border-black focus:border-blue-400 bg-white"
                  >
                    <option value="">Select business type</option>
                    <option value="cafe">Cafe</option>
                    <option value="restaurant">Restaurant</option>
                    <option value="office">Office</option>
                    <option value="retail">Retail Store</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold mb-2">MONTHLY VOLUME (LBS)</label>
                  <select
                    name="monthlyVolume"
                    value={formData.monthlyVolume}
                    onChange={handleChange}
                    className="w-full p-3 border-2 border-black focus:border-blue-400 bg-white"
                  >
                    <option value="">Select volume</option>
                    <option value="20-50">20-50 lbs</option>
                    <option value="50-100">50-100 lbs</option>
                    <option value="100-200">100-200 lbs</option>
                    <option value="200+">200+ lbs</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold mb-2">MESSAGE</label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="border-2 border-black focus:border-blue-400"
                    placeholder="Tell us about your business and coffee needs..."
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-blue-400 hover:bg-blue-500 text-black font-bold text-lg py-4 h-auto"
                >
                  SEND INQUIRY
                </Button>
              </form>
            </div>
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
