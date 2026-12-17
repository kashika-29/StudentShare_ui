'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ItemCard from '@/components/ItemCard';

export default function HomePage() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/items')
      .then(res => res.json())
      .then(data => {
        setItems(data.items || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const trendingItems = items.slice(0, 8);

  const quickActions = [
    {
      name: 'Buy',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
      ),
      href: '/browse?type=SELL',
      color: 'bg-[#124A32]',
    },
    {
      name: 'Rent',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      ),
      href: '/browse?type=RENT',
      color: 'bg-[#0D3828]',
    },
    {
      name: 'Lend',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      href: '/offer?type=BORROW',
      color: 'bg-[#E88B35]',
    },
    {
      name: 'Give Away',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
        </svg>
      ),
      href: '/browse?type=EXCHANGE',
      color: 'bg-[#124A32]',
    },
    {
      name: 'Sell',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      href: '/offer?type=SELL',
      color: 'bg-[#0D3828]',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F3E6]">
      <Navbar />

      {/* Hero Section - Full-width Photographic Banner */}
      <section className="relative h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden">
        {/* Background Image with Fallback */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#124A32] to-[#0D3828]">
          <img
            src="/hero-banner.jpg"
            alt="Students sharing items on campus"
            className="w-full h-full object-cover"
            onError={(e) => {
              // Fallback to gradient if image fails to load
              e.currentTarget.style.display = 'none';
            }}
          />
          {/* Forest Green Gradient Overlay for Text Contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#124A32]/80 via-[#124A32]/50 to-transparent"></div>
        </div>

        {/* Text Overlay - Positioned in Natural Empty Space */}
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-2xl">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-4 leading-tight">
                Reuse. Share. Save.
              </h1>
              <p className="text-lg md:text-xl lg:text-2xl text-[#F8F3E6] leading-relaxed">
                Find affordable items or give your unused ones a new home — right here on campus!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Action Navigation */}
      <section className="py-8 bg-[#FFFDF7] border-b border-[#e8e4d8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            {quickActions.map((action, index) => (
              <Link
                key={action.name}
                href={action.href}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg text-white font-medium transition-all hover:scale-105 hover:shadow-lg ${action.color}`}
              >
                {action.icon}
                <span>{action.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-heading font-bold text-[#124A32]">
              Trending on StudentShare 🔥
            </h2>
            <Link
              href="/browse"
              className="text-[#124A32] font-heading font-semibold hover:text-[#E88B35] transition-colors text-sm"
            >
              View all →
            </Link>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="text-4xl animate-spin">⏳</div>
              <p className="mt-4 text-[#1A1A1A] font-heading">Loading items...</p>
            </div>
          ) : trendingItems.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {trendingItems.map((item) => (
                <ItemCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-[#FFFDF7] border border-[#e8e4d8] rounded-xl">
              <p className="text-[#1A1A1A] font-heading">No items available yet. Be the first to list something!</p>
            </div>
          )}
        </div>
      </section>

      {/* Why StudentShare */}
      <section className="py-12 bg-[#FFFDF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-heading font-bold text-center text-[#124A32] mb-12">
            Why StudentShare?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white border border-[#e8e4d8] rounded-xl p-8 text-center hover:shadow-lg transition-shadow">
              <div className="text-5xl mb-4">💰</div>
              <h3 className="font-heading font-semibold text-xl text-[#124A32] mb-3">Affordable for Students</h3>
              <p className="text-sm text-[#1A1A1A]">Save money by renting or buying pre-loved items</p>
            </div>
            <div className="bg-white border border-[#e8e4d8] rounded-xl p-8 text-center hover:shadow-lg transition-shadow">
              <div className="text-5xl mb-4">🎯</div>
              <h3 className="font-heading font-semibold text-xl text-[#124A32] mb-3">Campus-Focused</h3>
              <p className="text-sm text-[#1A1A1A]">Buy and rent within your campus community</p>
            </div>
            <div className="bg-white border border-[#e8e4d8] rounded-xl p-8 text-center hover:shadow-lg transition-shadow">
              <div className="text-5xl mb-4">♻️</div>
              <h3 className="font-heading font-semibold text-xl text-[#124A32] mb-3">Reduce Waste</h3>
              <p className="text-sm text-[#1A1A1A]">Give unused items a second life</p>
            </div>
            <div className="bg-white border border-[#e8e4d8] rounded-xl p-8 text-center hover:shadow-lg transition-shadow">
              <div className="text-5xl mb-4">🤝</div>
              <h3 className="font-heading font-semibold text-xl text-[#124A32] mb-3">Support Peers</h3>
              <p className="text-sm text-[#1A1A1A]">Help fellow students save money and resources</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-[#124A32] to-[#0D3828] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            Have something to share?
          </h2>
          <p className="text-[#F8F3E6] mb-8 max-w-2xl mx-auto text-lg">
            List your items on StudentShare and help other students while earning money or decluttering your space.
          </p>
          <Link
            href="/offer"
            className="inline-block bg-[#E88B35] hover:bg-[#d67a2e] text-white px-10 py-4 rounded-lg font-heading font-semibold transition-colors text-lg"
          >
            Start Listing
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
