import React from 'react';
import Image from 'next/image';
import { prisma } from '../lib/prisma';
import { Star, ShieldCheck, Download, MapPin, ChefHat, Heart, Phone } from 'lucide-react';

export const revalidate = 0; // Disable cache so it always queries the live DB dynamically

export default async function Home() {
  // Fetch categories and products from the shared PostgreSQL database
  const categories = await prisma.category.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: 'asc' },
  });

  const products = await prisma.product.findMany({
    where: { isAvailable: true },
    include: {
      variants: true,
      reviews: true,
    },
  });

  return (
    <div className="min-h-screen bg-[#FFF8F0] text-[#1A1A1A] font-sans antialiased">
      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-[#E8E2D9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🌶️</span>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-[#E8590C]">ABBA EMI RUCHI ANDI</h1>
              <p className="text-xs text-[#777777] font-medium">అమ్మ చేతి రుచి... మీ ఇంటికి</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold">
            <a href="#menu" className="hover:text-[#E8590C] transition-colors">Menu Specials</a>
            <a href="#about" className="hover:text-[#E8590C] transition-colors">Our Kitchen</a>
            <a href="#download" className="hover:text-[#E8590C] transition-colors">Download Mobile App</a>
          </nav>
          <a
            href="#download"
            className="flex items-center gap-2 bg-[#E8590C] hover:bg-[#c84807] text-white px-5 py-2.5 rounded-full text-sm font-bold transition-all shadow-md shadow-[#E8590C]/20"
          >
            <Download size={16} />
            Get Mobile App
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32 bg-[#FFFDFB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#FFF6DC] px-4 py-1.5 rounded-full border border-[#F5A623]/20">
              <ChefHat size={16} color="#E8590C" />
              <span className="text-xs font-bold text-[#b07b00] uppercase tracking-wider">100% Authentic Homemade Recipes</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#1A1A1A] leading-tight">
              Craving for <span className="text-[#E8590C]">Amma's</span> Traditional Kitchen Cooked Delicacies?
            </h2>
            <p className="text-lg text-[#777777] leading-relaxed max-w-xl">
              Freshly ground Andhra Avakaya, spicy Kandi Podi, soft Nethi Ariselu, and comforting hot Sambar Rice combos. Prepared by mothers under maximum hygiene and delivered hot to your doorstep.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                href="#menu"
                className="flex h-14 items-center justify-center bg-[#E8590C] hover:bg-[#c84807] text-white rounded-full font-bold px-8 shadow-lg shadow-[#E8590C]/15 transition-all text-base"
              >
                Browse Traditional Menu
              </a>
              <a
                href="#download"
                className="flex h-14 items-center justify-center border-2 border-[#E8590C] hover:bg-[#E8590C]/5 text-[#E8590C] rounded-full font-bold px-8 transition-all text-base"
              >
                Download App (iOS & Android)
              </a>
            </div>
            {/* Stats row */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-[#E8E2D9]">
              <div>
                <p className="text-2xl font-black text-[#E8590C]">100%</p>
                <p className="text-xs text-[#777777] font-semibold uppercase mt-1">Preservative Free</p>
              </div>
              <div>
                <p className="text-2xl font-black text-[#E8590C]">15+</p>
                <p className="text-xs text-[#777777] font-semibold uppercase mt-1">Authentic Spices</p>
              </div>
              <div>
                <p className="text-2xl font-black text-[#E8590C]">45 Mins</p>
                <p className="text-xs text-[#777777] font-semibold uppercase mt-1">Doorstep Delivery</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative flex justify-center">
            {/* Hero Image */}
            <div className="relative w-80 h-96 sm:w-96 sm:h-[450px] rounded-3xl overflow-hidden shadow-2xl shadow-black/10 border-4 border-white rotate-2 hover:rotate-0 transition-transform duration-500">
              <img
                src="https://images.unsplash.com/photo-1601050690597-df056fb4ce78?w=800&auto=format&fit=crop&q=80"
                alt="Traditional Indian pickle paste"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-6">
                <TextTag text="ఆవకాయ పచ్చడి" />
                <h4 className="text-white text-xl font-bold mt-1">Fresh Andhra Avakaya</h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Categories Section */}
      <section className="py-16 bg-white border-y border-[#E8E2D9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-black text-center text-[#1A1A1A] mb-10">Authentic Categories</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="flex flex-col items-center p-6 bg-[#FFF8F0] rounded-2xl border border-[#E8E2D9] hover:border-[#E8590C] hover:shadow-md transition-all text-center group cursor-pointer"
              >
                <span className="text-4xl mb-4 group-hover:scale-110 transition-transform">{cat.icon}</span>
                <h4 className="font-bold text-[#1a1a1a] text-sm">{cat.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Menu / Products Section */}
      <section id="menu" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <h3 className="text-3xl sm:text-4xl font-black text-[#1A1A1A]">Freshly Ground Telugu Menu</h3>
          <p className="text-[#777777] text-sm sm:text-base">
            Order these dishes directly through our mobile application. All items are prepared fresh on daily rotation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((p) => {
            const defaultVar = p.variants.find((v) => v.isDefault) || p.variants[0];
            return (
              <div key={p.id} className="bg-white rounded-3xl overflow-hidden border border-[#E8E2D9] shadow-sm hover:shadow-xl transition-all flex flex-col h-full group">
                <div className="relative h-60 overflow-hidden bg-zinc-100">
                  <img
                    src={p.images[0]}
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-3.5 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm border border-[#E8E2D9]">
                    <Star size={14} className="fill-[#F5A623] text-[#F5A623]" />
                    <span className="text-xs font-bold text-[#1A1A1A]">
                      {p.reviews.length > 0
                        ? (p.reviews.reduce((sum, r) => sum + r.rating, 0) / p.reviews.length).toFixed(1)
                        : 'New'}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h4 className="font-black text-lg text-[#1A1A1A] group-hover:text-[#E8590C] transition-colors">
                      {p.name}
                    </h4>
                    <p className="text-[#777777] text-xs leading-relaxed line-clamp-3">
                      {p.description}
                    </p>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-[#E8E2D9]/70">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-[#777777] font-semibold">Price per {defaultVar?.weight}</span>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-xl font-black text-[#E8590C]">₹{defaultVar?.price.toString()}</span>
                        {defaultVar?.mrp > defaultVar?.price && (
                          <span className="text-xs text-[#777777] line-through">₹{defaultVar?.mrp.toString()}</span>
                        )}
                      </div>
                    </div>
                    
                    <a
                      href="#download"
                      className="flex h-11 w-full items-center justify-center bg-[#FFF8F0] hover:bg-[#E8590C]/10 text-[#E8590C] border border-[#E8590C]/20 rounded-xl text-xs font-bold transition-all"
                    >
                      Order on Mobile App
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Call to action section for downloads */}
      <section id="download" className="bg-[#E8590C] text-white py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight">
              Order Authentic Homemade Dishes Instantly
            </h3>
            <p className="text-white/80 leading-relaxed text-sm sm:text-base">
              Get the iOS & Android mobile application. Search, choose variants, check live delivery partner GPS mapping, pay securely via UPI, and enjoy nostalgic mom-cooked meals within 45 minutes.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl flex items-center gap-3">
                <span className="text-2xl">🍏</span>
                <div>
                  <p className="text-[10px] text-white/75 font-semibold uppercase">Download on the</p>
                  <p className="font-bold text-sm">iOS App Store</p>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl flex items-center gap-3">
                <span className="text-2xl">🤖</span>
                <div>
                  <p className="text-[10px] text-white/75 font-semibold uppercase">Get it on</p>
                  <p className="font-bold text-sm">Google Play Store</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-white/70 pt-4">
              <ShieldCheck size={16} />
              <span>Secure authentication via OTP & JWT</span>
            </div>
          </div>

          <div className="flex justify-center relative">
            {/* Phone Mockup representation */}
            <div className="relative w-64 h-[480px] bg-[#1A1A1A] rounded-[40px] border-4 border-white/30 overflow-hidden shadow-2xl">
              <div className="absolute top-0 inset-x-0 h-4 bg-black flex justify-center items-center">
                <div className="w-20 h-3 bg-black rounded-full" />
              </div>
              <div className="p-4 pt-6 bg-[#FFF8F0] h-full flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-[#E8590C]">Abba Emi Ruchi Andi</span>
                    <span className="text-[10px] bg-white px-2 py-0.5 rounded-full border border-gray-200">🛒 2</span>
                  </div>
                  <div className="bg-[#E8590C] text-white p-3.5 rounded-xl space-y-1">
                    <p className="text-[10px] uppercase font-bold text-[#FFF6DC]">Amma's Special</p>
                    <p className="text-xs font-bold">Mudhapappu Avakaya Rice</p>
                    <p className="text-[10px] opacity-80">1x serving prepared in hot Ghee</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-[10px] font-bold text-gray-500 uppercase">Live Kitchen Queue</p>
                    <div className="bg-white p-2.5 rounded-lg border border-gray-200 flex items-center gap-2.5">
                      <div className="w-2 h-2 rounded-full bg-[#E8590C] animate-pulse" />
                      <span className="text-[10px] font-medium">Chef is preparing your sambar combo...</span>
                    </div>
                  </div>
                </div>
                <div className="bg-[#E8590C] text-center py-2.5 rounded-xl text-white text-[11px] font-bold">
                  Order Status: Preparing
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1A1A1A] text-[#FFF8F0]/80 py-12 border-t border-[#E8E2D9]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🌶️</span>
              <h2 className="text-lg font-black tracking-tight text-white">ABBA EMI RUCHI ANDI</h2>
            </div>
            <p className="text-xs text-[#777777] leading-relaxed max-w-sm">
              Bringing authentic Telugu homemade pickles, podis, sweets, and traditional ready-to-eat combos from kitchen to customer doorsteps.
            </p>
          </div>
          <div>
            <h5 className="font-bold text-sm text-white mb-4">Contact Kitchen</h5>
            <ul className="space-y-2 text-xs text-[#777777]">
              <li className="flex items-center gap-2">
                <MapPin size={12} /> Madhapur Main Road, Hyderabad, Telangana
              </li>
              <li className="flex items-center gap-2">
                <Phone size={12} /> +91 987654 3210
              </li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-sm text-white mb-4">Credits</h5>
            <p className="text-xs text-[#777777]">
              "Amma Chethi Ruchi... Mee Intiki" <br />
              Authentic Telugu Cloud Kitchen mobile and web network © 2026.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function TextTag({ text }: { text: string }) {
  return (
    <span className="inline-block bg-[#FFF6DC] text-[#b07b00] text-[10px] font-bold px-2 py-0.5 rounded-md self-start border border-[#F5A623]/10">
      {text}
    </span>
  );
}
