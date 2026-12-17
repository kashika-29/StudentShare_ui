import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import SafeImage from './SafeImage';
import { getCategoryDefaultImage } from '@/lib/categoryImages';

interface ItemCardProps {
  item: {
    id: string;
    title: string;
    description: string;
    transactionType: string;
    condition: string;
    price: number | null;
    deposit: number | null;
    location: string;
    availableFrom: string;
    availableUntil: string;
    status: string;
    category: {
      name: string;
    };
    owner: {
      id: string;
      name: string;
      hostel: string;
    };
    images: {
      imageUrl: string;
    }[];
  };
}

export default function ItemCard({ item }: ItemCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [user, setUser] = useState<any>(null);
  const imageUrl = item.images[0]?.imageUrl || '';
  const fallbackImage = getCategoryDefaultImage(item.category.name);
  const router = useRouter();

  useEffect(() => {
    // Check if user is logged in
    fetch('/api/auth/me', { credentials: 'include' })
      .then(res => res.json())
      .then(data => {
        setUser(data.user);
        if (data.user) {
          checkWishlistStatus();
        }
      })
      .catch(() => setUser(null));
  }, [item.id]);

  const checkWishlistStatus = async () => {
    try {
      const response = await fetch('/api/wishlist', { credentials: 'include' });
      const data = await response.json();
      if (response.ok) {
        const inWishlist = data.items?.some((wItem: any) => wItem.id === item.id);
        setIsWishlisted(inWishlist);
      }
    } catch (error) {
      console.error('Error checking wishlist status:', error);
    }
  };

  const handleWishlistClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    // Check if user is logged in
    if (!user) {
      router.push('/login');
      return;
    }

    setIsLoading(true);
    try {
      if (isWishlisted) {
        // Remove from wishlist
        const response = await fetch(`/api/wishlist/${item.id}`, {
          method: 'DELETE',
          credentials: 'include',
        });
        if (response.ok) {
          setIsWishlisted(false);
        } else {
          const data = await response.json();
          alert(data.error || 'Failed to remove from wishlist');
        }
      } else {
        // Add to wishlist
        const response = await fetch('/api/wishlist', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ itemId: item.id }),
          credentials: 'include',
        });
        if (response.ok) {
          setIsWishlisted(true);
        } else {
          const data = await response.json();
          alert(data.error || 'Failed to add to wishlist');
        }
      }
    } catch (error) {
      console.error('Error updating wishlist:', error);
      alert('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const getTransactionBadge = () => {
    const badges = {
      BORROW: { text: 'Borrow', color: 'bg-[#124A32]' },
      RENT: { text: 'Rent', color: 'bg-[#0D3828]' },
      SELL: { text: 'Sell', color: 'bg-[#E88B35]' },
      EXCHANGE: { text: 'Free', color: 'bg-[#124A32]' },
    };
    const badge = badges[item.transactionType as keyof typeof badges] || badges.BORROW;
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${badge.color}`}>
        {badge.text}
      </span>
    );
  };

  const getPriceDisplay = () => {
    if (item.transactionType === 'SELL' && item.price) {
      return `$${item.price}`;
    }
    if (item.transactionType === 'RENT' && item.price) {
      return `$${item.price}/day`;
    }
    if (item.deposit) {
      return `Deposit: $${item.deposit}`;
    }
    return 'Free';
  };

  const isAvailable = item.status === 'AVAILABLE';

  return (
    <Link href={`/items/${item.id}`}>
      <div className="bg-[#FFFDF7] border border-[#e8e4d8] rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer h-full flex flex-col group">
        {/* Image */}
        <div className="relative h-56 bg-gray-100">
          <SafeImage
            src={imageUrl}
            alt={item.title}
            fallback={fallbackImage}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />

          {/* Wishlist Icon */}
          <button
            onClick={handleWishlistClick}
            disabled={isLoading}
            className="absolute top-3 right-3 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-md disabled:opacity-50 z-10"
            title={user ? (isWishlisted ? 'Remove from wishlist' : 'Add to wishlist') : 'Login to save to wishlist'}
          >
            <svg
              className={`w-5 h-5 ${isWishlisted ? 'text-[#E88B35] fill-current' : 'text-gray-400'}`}
              fill={isWishlisted ? 'currentColor' : 'none'}
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          </button>

          {/* Transaction Badge */}
          <div className="absolute top-3 left-3">
            {getTransactionBadge()}
          </div>

          {/* Unavailable Overlay */}
          {!isAvailable && (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
              <span className="text-white font-semibold text-sm px-4 py-2 bg-black/70 rounded-lg">
                Unavailable
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5 flex-1 flex flex-col">
          <h3 className="font-heading font-semibold text-lg text-[#1A1A1A] mb-2 line-clamp-1">
            {item.title}
          </h3>
          <p className="text-sm text-gray-600 mb-3 line-clamp-2 flex-1">{item.description}</p>

          <div className="flex items-center justify-between mb-3">
            <span className="text-2xl font-bold text-[#124A32]">{getPriceDisplay()}</span>
            <span className="text-xs text-gray-500 bg-[#F8F3E6] px-2 py-1 rounded-full">{item.condition}</span>
          </div>

          <div className="flex items-center space-x-1 text-xs text-gray-600 mb-3">
            <svg className="w-4 h-4 text-[#124A32]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="truncate">{item.location}</span>
          </div>

          <div className="flex items-center justify-between text-xs text-gray-600 pt-3 border-t border-[#e8e4d8]">
            <span className="truncate font-medium">{item.owner.name}</span>
            <span className={`font-medium ${isAvailable ? 'text-[#124A32]' : 'text-gray-400'}`}>
              {isAvailable ? 'Available' : 'Unavailable'}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
