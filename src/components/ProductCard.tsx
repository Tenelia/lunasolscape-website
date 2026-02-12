'use client'

import { useCart } from '@/contexts/CartContext'
import { useTheme } from '@/components/ThemeProvider'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

interface Product {
  id: string
  name: string
  price: number
  image: string
  description: string
  category: string
  designer: string
  collection: string
  colors: string[]
  inStock: boolean
  rating: number
  reviewCount: number
}

interface ProductCardProps {
  product: Product
}

// Color mapping for common color names to CSS classes
const colorMapping: Record<string, string> = {
  red: 'bg-red-500',
  blue: 'bg-blue-500',
  green: 'bg-green-500',
  yellow: 'bg-yellow-500',
  purple: 'bg-purple-500',
  pink: 'bg-pink-500',
  orange: 'bg-orange-500',
  gray: 'bg-gray-500',
  black: 'bg-black',
  white: 'bg-white border-2',
  gold: 'bg-gradient-to-r from-yellow-400 to-yellow-600',
  silver: 'bg-gradient-to-r from-gray-300 to-gray-500',
  rose: 'bg-gradient-to-r from-pink-400 to-rose-500',
}

const ColorDot = ({ color, isDark }: { color: string; isDark: boolean }) => {
  const colorClass = colorMapping[color.toLowerCase()] || 'bg-gray-400'

  return (
    <div
      className={`h-4 w-4 rounded-full border ${isDark ? 'border-gray-600' : 'border-gray-400'} ${colorClass}`}
      title={color}
    />
  )
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false)
  const { addToCart, getCartItemQuantity } = useCart()
  const { isDark } = useTheme()

  // Theme-aware colors for text elements
  const getAccentColor = () => {
    return isDark ? 'text-purple-400' : 'text-orange-700'
  }

  const getMetaColor = () => {
    // WCAG AA compliant: gray-500 on white = 4.6:1, gray-400 on gray-800 = 4.5:1
    return isDark ? 'text-gray-400' : 'text-gray-500'
  }

  const getButtonGradient = () => {
    return isDark
      ? 'from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700'
      : 'from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700'
  }

  const getCardBackground = () => {
    return isDark ? 'bg-gray-800' : 'bg-white'
  }

  const getCategoryBadgeStyle = () => {
    // Solid backgrounds for reliable contrast
    return isDark 
      ? 'bg-purple-800 text-purple-200' 
      : 'bg-orange-100 text-orange-700'
  }

  const handleAddToCart = () => {
    addToCart(product.id, 1)
  }

  const handleWishlistToggle = () => {
    setIsWishlisted(!isWishlisted)
    // TODO: Implement wishlist API call
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price)
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span
        key={i}
        className={`text-sm ${
          i < Math.floor(rating) ? 'text-yellow-500' : isDark ? 'text-gray-500' : 'text-gray-400'
        }`}
      >
        ★
      </span>
    ))
  }

  const itemQuantity = getCartItemQuantity(product.id)

  return (
    <div className={`group relative overflow-hidden rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl ${getCardBackground()}`}>
      {/* Product Image */}
      <div className='relative aspect-square overflow-hidden'>
        <Link href={`/products/${product.id}`}>
          <Image
            src={product.image}
            alt={product.name}
            fill
            className='object-cover transition-transform duration-300 group-hover:scale-105'
          />
        </Link>

        {/* Wishlist Button */}
        <button
          onClick={handleWishlistToggle}
          className={`absolute top-3 right-3 rounded-full p-2 backdrop-blur-sm transition-colors duration-200 ${isDark ? 'bg-gray-800/90 hover:bg-gray-700' : 'bg-white/90 hover:bg-white'}`}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <svg
            className={`h-5 w-5 ${
              isWishlisted
                ? 'fill-current text-red-500'
                : isDark ? 'text-gray-300' : 'text-gray-600'
            }`}
            fill='none'
            stroke='currentColor'
            viewBox='0 0 24 24'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2}
              d='M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z'
            />
          </svg>
        </button>

        {/* Stock Status */}
        {!product.inStock && (
          <div className='absolute inset-0 flex items-center justify-center bg-black/50'>
            <span className='rounded-full bg-red-700 px-3 py-1 text-sm font-medium text-white'>
              Out of Stock
            </span>
          </div>
        )}

        {/* Quick Add to Cart */}
        {product.inStock && (
          <div className='absolute right-3 bottom-3 left-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100'>
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className={`w-full transform rounded-lg bg-gradient-to-r px-4 py-2 font-medium text-white transition-all duration-200 hover:scale-105 disabled:cursor-not-allowed disabled:opacity-50 ${getButtonGradient()}`}
            >
              {itemQuantity > 0 ? `In Cart (${itemQuantity})` : 'Quick Add'}
            </button>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className='p-4'>
        {/* Category & Designer */}
        <div className={`mb-2 flex items-center justify-between text-xs ${getMetaColor()}`}>
          <span className={`rounded-full px-2 py-1 font-medium ${getCategoryBadgeStyle()}`}>
            {product.category}
          </span>
          <span>{product.designer}</span>
        </div>

        {/* Product Name */}
        <Link href={`/products/${product.id}`}>
          <h3 className={`mb-2 line-clamp-2 font-semibold transition-colors ${isDark ? 'text-white hover:text-purple-400' : 'text-gray-900 hover:text-orange-600'}`}>
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className='mb-3 flex items-center gap-2'>
          <div className='flex items-center'>{renderStars(product.rating)}</div>
          <span className={`text-xs ${getMetaColor()}`}>
            ({product.reviewCount})
          </span>
        </div>

        {/* Colors */}
        {product.colors.length > 0 && (
          <div className='mb-3 flex items-center gap-1'>
            <span className={`mr-2 text-xs ${getMetaColor()}`}>
              Colors:
            </span>
            {product.colors.slice(0, 4).map((color, index) => (
              <ColorDot key={index} color={color} isDark={isDark} />
            ))}
            {product.colors.length > 4 && (
              <span className={`text-xs ${getMetaColor()}`}>
                +{product.colors.length - 4}
              </span>
            )}
          </div>
        )}

        {/* Price & Collection */}
        <div className='flex items-center justify-between'>
          <div>
            <span className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {formatPrice(product.price)}
            </span>
            <div className={`text-xs ${getAccentColor()}`}>
              {product.collection}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
