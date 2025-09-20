"use client"

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Car } from '@/lib/types'
import { formatPrice } from '@/lib/data'
import { Zap } from 'lucide-react'

interface CarCardProps {
  car: Car
}

export default function CarCard({ car }: CarCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  
  return (
    <motion.div 
      className="group bg-card rounded-lg overflow-hidden relative"
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link href={`/cars/${car.id}`} className="block">
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={car.images.main}
            alt={`${car.brand} ${car.model}`}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        
        <div className="p-6">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h3 className="text-xl font-medium font-serif">{car.model}</h3>
              <p className="text-muted-foreground">{car.brand}</p>
            </div>
            <div className="flex items-center bg-background/80 backdrop-blur-sm px-2 py-1 rounded text-sm">
              <Zap size={14} className="mr-1 text-primary" />
              <span>{car.performance.horsepower} HP</span>
            </div>
          </div>
          
          <p className="text-lg font-medium mb-3">{formatPrice(car.price)}</p>
          
          <p className="text-muted-foreground text-sm line-clamp-2 mb-4">{car.description.short}</p>
          
          <div className="flex flex-wrap gap-2">
            {car.tags.slice(0, 3).map(tag => (
              <span 
                key={tag} 
                className="px-2 py-1 bg-muted text-muted-foreground rounded-full text-xs capitalize"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Link>
      
      <motion.div 
        className="absolute bottom-0 left-0 right-0 bg-primary text-primary-foreground text-center py-3 font-medium"
        initial={{ y: '100%' }}
        animate={{ y: isHovered ? 0 : '100%' }}
        transition={{ duration: 0.3 }}
      >
        View Details
      </motion.div>
    </motion.div>
  )
}