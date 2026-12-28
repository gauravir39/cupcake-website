import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import BestsellersSection from '../components/BestsellersSection'
import CustomerReviewsSection from '../components/CustomerReviewsSection'
import HeroSection from '../components/HeroSection'
import LittleDelightsSection from '../components/LittleDelightsSection'
import NewsletterSection from '../components/NewsletterSection'
import PremiumGallerySection from '../components/PremiumGallerySection'
import ShopByCategorySection from '../components/ShopByCategorySection'
import SignatureCollectionSection from '../components/SignatureCollectionSection'
import WhyChooseUsSection from '../components/WhyChooseUsSection'
import Wordmark from '../components/Wordmark'

export default function HomePage() {
  return (
    <div>
      {/* Full-Width Edge-to-Edge Cinematic Hero */}
      <HeroSection />

      {/* Shop by Category */}
      <ShopByCategorySection />

      {/* Section 1: Signature Collection (Cakes & Cupcakes) */}
      <SignatureCollectionSection />

      {/* Section 2: Little Delights (Donuts, Croissants, Brownies, Cheesecakes) */}
      <LittleDelightsSection />

      {/* Section 3: Bestsellers */}
      <BestsellersSection />

      {/* Section 3.5: Premium Photo Showcase Carousel */}
      <PremiumGallerySection />

      {/* Section 4: Why Choose Us */}
      <WhyChooseUsSection />

      {/* Customer Reviews (Hidden until authentic reviews are available) */}
      <CustomerReviewsSection reviews={[]} />

      {/* Newsletter */}
      <NewsletterSection />

      {/* Section 5: Boutique Brand Closing Strip */}
      <section className="bg-cream py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
          <Wordmark size="lg" to={null} />
          <p className="mt-4 font-serif text-2xl font-medium text-cocoa sm:text-3xl">
            Happiness in every bite.
          </p>
          <p className="mx-auto mt-3 max-w-lg text-sm sm:text-base text-cocoa-muted">
            Order ready-made favourites as a guest with flexible delivery date
            and time selection—crafted fresh for celebrations and everyday treats.
          </p>
          <div className="mt-7 flex justify-center">
            <Link
              to="/products"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-cocoa px-8 text-sm font-semibold text-cream transition-colors hover:bg-cocoa-deep"
            >
              <span>Browse Full Menu</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
