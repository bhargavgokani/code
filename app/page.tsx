'use client'

import { ShoppingCart, Heart, Menu, X, ChevronRight } from 'lucide-react'
import { useState } from 'react'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-background border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-foreground tracking-tight">
              LUXE
              <span className="text-accent ml-1">THREADS</span>
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-foreground hover:text-accent transition">
              Collections
            </a>
            <a href="#" className="text-foreground hover:text-accent transition">
              About
            </a>
            <a href="#" className="text-foreground hover:text-accent transition">
              Contact
            </a>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <button className="text-foreground hover:text-accent transition hidden sm:block">
              <Heart size={20} />
            </button>
            <button className="text-foreground hover:text-accent transition relative">
              <ShoppingCart size={20} />
              <span className="absolute -top-2 -right-2 bg-accent text-accent-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
                0
              </span>
            </button>
            <button
              className="md:hidden text-foreground"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden pt-4 border-t border-border mt-4 flex flex-col gap-4">
            <a href="#" className="text-foreground hover:text-accent transition">
              Collections
            </a>
            <a href="#" className="text-foreground hover:text-accent transition">
              About
            </a>
            <a href="#" className="text-foreground hover:text-accent transition">
              Contact
            </a>
          </nav>
        )}
      </div>
    </header>
  )
}

const Hero = () => {
  return (
    <section className="bg-gradient-to-b from-muted to-background py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center space-y-8">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light text-balance leading-tight text-foreground">
            Timeless elegance meets contemporary style
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
            Discover our curated collection of premium clothing, crafted with attention to detail and designed for those who appreciate quality and style.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button className="bg-foreground text-background px-8 py-3 font-semibold hover:opacity-90 transition">
              Shop Collection
            </button>
            <button className="border-2 border-foreground text-foreground px-8 py-3 font-semibold hover:bg-foreground hover:text-background transition">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

const ProductShowcase = () => {
  const products = [
    {
      id: 1,
      name: 'Silk Essentials Blouse',
      price: '$149',
      image: '/elegant-silk-blouse-on-mannequin.jpg',
      category: 'Tops',
    },
    {
      id: 2,
      name: 'Classic Tailored Blazer',
      price: '$249',
      image: '/navy-blue-tailored-blazer-jacket.jpg',
      category: 'Outerwear',
    },
    {
      id: 3,
      name: 'Premium Denim Collection',
      price: '$129',
      image: '/high-quality-dark-wash-denim-jeans.jpg',
      category: 'Bottoms',
    },
    {
      id: 4,
      name: 'Minimalist Trousers',
      price: '$159',
      image: '/cream-colored-minimalist-trousers.jpg',
      category: 'Bottoms',
    },
  ]

  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h3 className="text-3xl md:text-4xl font-light text-foreground mb-4">
            Featured Collection
          </h3>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Carefully selected pieces to elevate your wardrobe
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="relative bg-muted rounded-lg overflow-hidden mb-4 aspect-square">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <button className="absolute top-4 right-4 bg-background text-foreground p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                  <Heart size={20} />
                </button>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground uppercase tracking-wide">
                  {product.category}
                </p>
                <h4 className="text-lg font-medium text-foreground">
                  {product.name}
                </h4>
                <p className="text-foreground font-semibold">{product.price}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <button className="inline-flex items-center gap-2 text-foreground font-semibold hover:text-accent transition group">
            View All Products
            <ChevronRight size={20} className="group-hover:translate-x-1 transition" />
          </button>
        </div>
      </div>
    </section>
  )
}

const Features = () => {
  const features = [
    {
      icon: '✨',
      title: 'Premium Quality',
      description: 'Made from the finest materials sourced globally',
    },
    {
      icon: '🚚',
      title: 'Free Shipping',
      description: 'On orders over $100 worldwide delivery',
    },
    {
      icon: '↩️',
      title: 'Easy Returns',
      description: '30-day returns on all items, no questions asked',
    },
    {
      icon: '🛡️',
      title: 'Secure Payment',
      description: 'Your privacy and security guaranteed',
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="text-center">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h4 className="text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h4>
              <p className="text-muted-foreground text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const Newsletter = () => {
  return (
    <section className="py-16 md:py-24 bg-foreground text-background">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h3 className="text-3xl md:text-4xl font-light mb-4 text-balance">
          Stay Updated with New Collections
        </h3>
        <p className="text-background/80 mb-8 text-lg">
          Subscribe to our newsletter for exclusive previews and special offers
        </p>
        <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-4 py-3 bg-background text-foreground placeholder:text-muted-foreground rounded outline-none"
          />
          <button
            type="submit"
            className="bg-accent text-accent-foreground px-8 py-3 font-semibold hover:opacity-90 transition whitespace-nowrap"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  )
}

const Footer = () => {
  return (
    <footer className="bg-background border-t border-border py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <h4 className="font-semibold text-foreground mb-4">Shop</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <a href="#" className="hover:text-accent transition">
                  New Arrivals
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition">
                  Best Sellers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition">
                  Collections
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <a href="#" className="hover:text-accent transition">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-4">Support</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <a href="#" className="hover:text-accent transition">
                  Shipping Info
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition">
                  Returns
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition">
                  FAQ
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-4">Legal</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <a href="#" className="hover:text-accent transition">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition">
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            © 2025 Luxe Threads. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-muted-foreground hover:text-accent transition">
              Instagram
            </a>
            <a href="#" className="text-muted-foreground hover:text-accent transition">
              Facebook
            </a>
            <a href="#" className="text-muted-foreground hover:text-accent transition">
              Twitter
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <ProductShowcase />
      <Features />
      <Newsletter />
      <Footer />
    </div>
  )
}
