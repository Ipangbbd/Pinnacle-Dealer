import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { getFeaturedCar, formatPrice, cars } from '@/lib/data'
import FeaturedCar from '@/components/featured-car'
import CarCard from '@/components/car-card'

export default function Home() {
  const featuredCar = getFeaturedCar()
  const highlightedCars = cars.slice(0, 3)

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-screen">
        <div className="absolute inset-0 bg-black/60 z-10"></div>
        <div 
          className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background z-10"
        ></div>
        <div className="absolute inset-0">
          <Image
            src={"https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"}
            alt={`${featuredCar.brand} ${featuredCar.model}`}
            fill
            priority
            className="object-cover"
          />
        </div>
        <div className="container mx-auto px-4 relative z-20 h-full flex flex-col justify-center">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif leading-tight mb-4">
              Experience Automotive Excellence
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl">
              Discover our curated collection of the world's most prestigious vehicles, each representing the pinnacle of luxury, performance, and craftsmanship.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                href="/catalog" 
                className="inline-flex items-center justify-center bg-primary text-primary-foreground px-6 py-3 rounded-md font-medium transition-all hover:bg-primary/90"
              >
                Explore Catalog
              </Link>
              <Link 
                href={`/cars/${featuredCar.id}`} 
                className="inline-flex items-center justify-center bg-transparent text-primary-foreground border border-primary-foreground px-6 py-3 rounded-md font-medium transition-all hover:bg-primary-foreground/10"
              >
                View Featured Car
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Car Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-baseline mb-12">
            <h2 className="text-3xl md:text-4xl font-serif">Featured Vehicle</h2>
            <Link 
              href={`/cars/${featuredCar.id}`} 
              className="group inline-flex items-center text-sm font-medium text-primary mt-4 md:mt-0"
            >
              View Details <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <FeaturedCar car={featuredCar} />
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-baseline mb-12">
            <h2 className="text-3xl md:text-4xl font-serif">Exceptional Selections</h2>
            <Link 
              href="/catalog" 
              className="group inline-flex items-center text-sm font-medium text-primary mt-4 md:mt-0"
            >
              View All <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {highlightedCars.map(car => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif mb-6">The Pinnacle Experience</h2>
              <p className="text-muted-foreground mb-6">
                Our expertise lies in curating only the most exceptional vehicles that represent the pinnacle of automotive engineering, design, and luxury. Each automobile in our collection has been selected for its extraordinary characteristics and heritage.
              </p>
              <p className="text-muted-foreground mb-8">
                We invite you to explore our catalog, compare different models, and discover the unique stories behind these masterpieces of automotive craftsmanship.
              </p>
              <Link 
                href="/about" 
                className="inline-flex items-center justify-center bg-primary text-primary-foreground px-6 py-3 rounded-md font-medium transition-all hover:bg-primary/90"
              >
                Learn More
              </Link>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
              <Image
                src="https://images.pexels.com/photos/2127039/pexels-photo-2127039.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                alt="Luxury automotive experience"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}