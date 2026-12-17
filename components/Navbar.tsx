'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import StudentShareLogo from './StudentShareLogo';

export default function Navbar() {
  const [user, setUser] = useState<any>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [wishlistCount, setWishlistCount] = useState(0);
  const router = useRouter();

  useEffect(() => {
    fetch('/api/auth/me')
      .then(res => res.json())
      .then(data => {
        setUser(data.user);
        if (data.user) {
          fetchWishlistCount();
        }
      })
      .catch(() => setUser(null));
  }, []);

  const fetchWishlistCount = async () => {
    try {
      const response = await fetch('/api/wishlist', { credentials: 'include' });
      const data = await response.json();
      if (response.ok) {
        setWishlistCount(data.items?.length || 0);
      }
    } catch (error) {
      console.error('Error fetching wishlist count:', error);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
    setWishlistCount(0);
    window.location.href = '/';
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/browse?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <nav className="bg-[#FFFDF7] border-b border-[#e8e4d8] sticky top-0 z-50">
      <div className="px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <StudentShareLogo className="w-10 h-10" />
            <span className="text-xl font-bold font-heading text-[#124A32]">
              StudentShare
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {/* Navigation Links */}
            <Link href="/browse" className="text-[#1A1A1A] hover:text-[#124A32] transition-colors text-sm font-medium">
              Browse
            </Link>
            <Link href="/browse?type=SELL" className="text-[#1A1A1A] hover:text-[#124A32] transition-colors text-sm font-medium">
              Buy
            </Link>
            <Link href="/browse?type=RENT" className="text-[#1A1A1A] hover:text-[#124A32] transition-colors text-sm font-medium">
              Rent
            </Link>
            <Link href="/offer?type=BORROW" className="text-[#1A1A1A] hover:text-[#124A32] transition-colors text-sm font-medium">
              Lend
            </Link>
            <Link href="/offer?type=SELL" className="text-[#1A1A1A] hover:text-[#124A32] transition-colors text-sm font-medium">
              Sell
            </Link>
            <Link href="/browse?type=EXCHANGE" className="text-[#1A1A1A] hover:text-[#124A32] transition-colors text-sm font-medium">
              Give Away
            </Link>

            {/* Search */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-48 px-3 py-2 border border-[#d4d0c6] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#124A32] text-sm"
              />
              <button
                onClick={handleSearch}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-[#124A32]"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>

            {/* User Actions */}
            {user ? (
              <>
                {/* Wishlist */}
                <Link href="/wishlist" className="text-[#1A1A1A] hover:text-[#124A32] transition-colors p-2 relative">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  {wishlistCount > 0 && (
                    <span className="absolute top-0 right-0 bg-[#E88B35] text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                      {wishlistCount}
                    </span>
                  )}
                </Link>

                {/* Notifications */}
                <button className="text-[#1A1A1A] hover:text-[#124A32] transition-colors p-2 relative">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                  </svg>
                  <span className="absolute top-0 right-0 bg-[#E88B35] text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                    2
                  </span>
                </button>

                {/* Profile Dropdown */}
                <div className="relative group">
                  <button className="flex items-center space-x-2 hover:text-[#124A32] transition-colors">
                    <div className="w-8 h-8 bg-[#124A32] rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {user?.name?.charAt(0) || 'U'}
                    </div>
                  </button>
                  <div className="absolute top-full right-0 mt-2 w-48 bg-white border border-[#e8e4d8] rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
                    <Link href="/dashboard" className="block px-4 py-2 hover:bg-[#F8F3E6] text-[#1A1A1A] transition-colors">
                      Dashboard
                    </Link>
                    <Link href="/profile" className="block px-4 py-2 hover:bg-[#F8F3E6] text-[#1A1A1A] transition-colors">
                      Profile
                    </Link>
                    <hr className="my-1 border-[#e8e4d8]" />
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 hover:bg-[#F8F3E6] text-[#1A1A1A] transition-colors"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-[#1A1A1A] hover:text-[#124A32] transition-colors text-sm font-medium"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="bg-[#124A32] hover:bg-[#0D3828] text-white px-4 py-2 rounded-lg font-heading font-semibold transition-colors text-sm"
                >
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#1A1A1A]"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-[#e8e4d8]">
            {/* Mobile Search */}
            <form onSubmit={handleSearch} className="mb-4">
              <input
                type="text"
                placeholder="Search items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 border border-[#d4d0c6] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#124A32]"
              />
            </form>

            <Link href="/browse" className="block py-2 text-[#1A1A1A] hover:text-[#124A32]">
              Browse
            </Link>
            <Link href="/browse?type=SELL" className="block py-2 text-[#1A1A1A] hover:text-[#124A32]">
              Buy
            </Link>
            <Link href="/browse?type=RENT" className="block py-2 text-[#1A1A1A] hover:text-[#124A32]">
              Rent
            </Link>
            <Link href="/offer?type=BORROW" className="block py-2 text-[#1A1A1A] hover:text-[#124A32]">
              Lend
            </Link>
            <Link href="/offer?type=SELL" className="block py-2 text-[#1A1A1A] hover:text-[#124A32]">
              Sell
            </Link>
            <Link href="/browse?type=EXCHANGE" className="block py-2 text-[#1A1A1A] hover:text-[#124A32]">
              Give Away
            </Link>

            {user ? (
              <>
                <Link href="/wishlist" className="block py-2 text-[#1A1A1A] hover:text-[#124A32]">
                  Wishlist
                </Link>
                <Link href="/dashboard" className="block py-2 text-[#1A1A1A] hover:text-[#124A32]">
                  Dashboard
                </Link>
                <Link href="/profile" className="block py-2 text-[#1A1A1A] hover:text-[#124A32]">
                  Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="block py-2 text-[#1A1A1A] hover:text-[#124A32] w-full text-left"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="block py-2 text-[#1A1A1A] hover:text-[#124A32]">
                  Login
                </Link>
                <Link href="/register" className="block py-2 text-[#1A1A1A] hover:text-[#124A32]">
                  Register
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
