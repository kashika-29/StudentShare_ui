'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ItemCard from '@/components/ItemCard';

export default function WishlistPage() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchWishlist();
  }, []);

  const fetchWishlist = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/wishlist', {
        credentials: 'include',
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch wishlist');
      }

      setItems(data.items || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (itemId: string) => {
    try {
      const response = await fetch(`/api/wishlist/${itemId}`, {
        method: 'DELETE',
        credentials: 'include',
      });

      if (!response.ok) {
        throw new Error('Failed to remove item');
      }

      // Refresh wishlist
      await fetchWishlist();
    } catch (err) {
      console.error('Error removing item:', err);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F3E6]">
      <Navbar />

      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <h1 className="text-3xl font-heading font-bold text-[#124A32] mb-6">
          My Wishlist
        </h1>

        {loading ? (
          <div className="text-center py-12">
            <div className="text-4xl animate-spin">⏳</div>
            <p className="mt-4 text-[#1A1A1A] font-heading">Loading wishlist...</p>
          </div>
        ) : error ? (
          <div className="text-center py-12 bg-[#FFFDF7] border border-[#e8e4d8] rounded-xl">
            <p className="text-[#1A1A1A]">{error}</p>
          </div>
        ) : items.length === 0 ? (
          <div className="text-center py-12 bg-[#FFFDF7] border border-[#e8e4d8] rounded-xl">
            <div className="text-5xl mb-4">❤️</div>
            <h3 className="text-lg font-heading font-semibold text-[#124A32] mb-2">
              Your wishlist is empty
            </h3>
            <p className="text-sm text-[#1A1A1A] mb-4">
              Start adding items you love!
            </p>
            <Link
              href="/browse"
              className="inline-block bg-[#124A32] hover:bg-[#0D3828] text-white px-6 py-2 rounded-lg font-heading font-semibold transition-colors"
            >
              Browse Items
            </Link>
          </div>
        ) : (
          <>
            <p className="text-sm text-[#1A1A1A] mb-6">
              {items.length} item{items.length !== 1 ? 's' : ''} in your wishlist
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {items.map((item) => (
                <div key={item.id} className="relative">
                  <ItemCard item={item} />
                  <button
                    onClick={() => handleRemove(item.id)}
                    className="absolute top-3 right-3 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center hover:bg-red-50 transition-colors shadow-md z-10"
                    title="Remove from wishlist"
                  >
                    <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <Footer />
    </div>
  );
}
