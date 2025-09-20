"use client"

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Car } from '@/lib/types'
import { formatPrice } from '@/lib/data'
import { Gauge, Zap, Award, ArrowRight } from 'lucide-react'

interface FeaturedCarProps {
  car: Car
}

export default function FeaturedCar({ car }: FeaturedCarProps) {
  const [activeImage, setActiveImage] = useState(0)
  const images = [car.images.main, ...car.images.gallery]
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
      <div className="relative overflow-hidden rounded-lg aspect-[16/9]">
        <motion.div
          key={activeImage}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0"
        >
          <Image
            src={images[activeImage]}
            alt={`${car.brand} ${car.model}`}
            fill
            className="object-cover"
          />
        </motion.div>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveImage(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                activeImage === index ? 'bg-white w-4' : 'bg-white/50'
              }`}
              aria-label={`View image ${index + 1}`}
            />
          ))}
        </div>
      </div>
      
      <div className="flex flex-col">
        <div className="flex flex-col mb-6">
          <span className="text-sm text-muted-foreground uppercase tracking-wider mb-2">Featured Vehicle</span>
          <h3 className="text-3xl md:text-4xl font-serif mb-1">{car.model}</h3>
          <p className="text-xl font-light text-muted-foreground">{car.brand}</p>
        </div>
        
        <p className="text-lg mb-6">{formatPrice(car.price)}</p>
        
        <p className="text-muted-foreground mb-8">{car.description.short}</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="flex flex-col items-center p-4 bg-card rounded-lg">
            <Gauge className="mb-2 text-primary" size={24} />
            <span className="text-sm font-medium">Power</span>
            <span className="text-lg">{car.performance.horsepower} HP</span>
          </div>
          
          <div className="flex flex-col items-center p-4 bg-card rounded-lg">
            <Zap className="mb-2 text-primary" size={24} />
            <span className="text-sm font-medium">0-60 mph</span>
            <span className="text-lg">{car.performance.acceleration}s</span>
          </div>
          
          <div className="flex flex-col items-center p-4 bg-card rounded-lg">
            <Award className="mb-2 text-primary" size={24} />
            <span className="text-sm font-medium">Top Speed</span>
            <span className="text-lg">{car.performance.topSpeed} mph</span>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2 mb-8">
          {car.tags.map(tag => (
            <span 
              key={tag} 
              className="px-3 py-1 bg-muted text-muted-foreground rounded-full text-xs capitalize"
            >
              {tag}
            </span>
          ))}
        </div>
        
        <Link 
          href={`/cars/${car.id}`}
          className="group inline-flex items-center justify-center bg-primary text-primary-foreground px-6 py-3 rounded-md font-medium transition-all hover:bg-primary/90 self-start"
        >
          Discover Details <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  )
}