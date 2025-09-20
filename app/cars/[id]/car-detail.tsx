"use client"

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Car } from '@/lib/types'
import { formatPrice } from '@/lib/data'
import { 
  ChevronLeft, ChevronRight, 
  ArrowLeft, Gauge, Zap, Clock, 
  Award, PlusCircle, ShoppingBag 
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import CarComparison from '@/components/car-comparison'

interface CarDetailProps {
  car: Car
}

export default function CarDetail({ car }: CarDetailProps) {
  const router = useRouter()
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [showComparison, setShowComparison] = useState(false)
  
  const images = [car.images.main, ...car.images.gallery]
  
  return (
    <div className="pt-20 pb-24">
      <AnimatePresence>
        {showComparison && (
          <CarComparison 
            car={car} 
            onClose={() => setShowComparison(false)} 
          />
        )}
      </AnimatePresence>
      
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <Link 
            href="/catalog"
            className="inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft size={16} className="mr-2" />
            Back to Catalog
          </Link>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="relative">
            <div className="relative aspect-[16/9] overflow-hidden rounded-lg mb-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedImageIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={images[selectedImageIndex]}
                    alt={`${car.brand} ${car.model}`}
                    fill
                    priority
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
              
              <button 
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm p-2 rounded-full"
                onClick={() => setSelectedImageIndex(prev => (prev === 0 ? images.length - 1 : prev - 1))}
                aria-label="Previous image"
              >
                <ChevronLeft size={20} />
              </button>
              
              <button 
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm p-2 rounded-full"
                onClick={() => setSelectedImageIndex(prev => (prev === images.length - 1 ? 0 : prev + 1))}
                aria-label="Next image"
              >
                <ChevronRight size={20} />
              </button>
            </div>
            
            <div className="flex space-x-2 justify-center">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`relative w-16 h-16 rounded-md overflow-hidden transition-all ${
                    selectedImageIndex === index ? 'ring-2 ring-primary ring-offset-2 ring-offset-background' : 'opacity-70'
                  }`}
                  aria-label={`View image ${index + 1}`}
                >
                  <Image
                    src={image}
                    alt={`Thumbnail ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <div className="mb-6">
              <h1 className="text-3xl md:text-4xl font-serif mb-1">{car.model}</h1>
              <p className="text-xl text-muted-foreground">{car.brand}</p>
            </div>
            
            <p className="text-2xl font-light mb-6">{formatPrice(car.price)}</p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="flex flex-col items-center p-3 bg-card rounded-lg">
                <Gauge className="mb-1 text-primary" size={20} />
                <span className="text-xs font-medium">Horsepower</span>
                <span className="text-base">{car.performance.horsepower} HP</span>
              </div>
              
              <div className="flex flex-col items-center p-3 bg-card rounded-lg">
                <Zap className="mb-1 text-primary" size={20} />
                <span className="text-xs font-medium">Torque</span>
                <span className="text-base">{car.performance.torque} lb-ft</span>
              </div>
              
              <div className="flex flex-col items-center p-3 bg-card rounded-lg">
                <Clock className="mb-1 text-primary" size={20} />
                <span className="text-xs font-medium">0-60 mph</span>
                <span className="text-base">{car.performance.acceleration}s</span>
              </div>
              
              <div className="flex flex-col items-center p-3 bg-card rounded-lg">
                <Award className="mb-1 text-primary" size={20} />
                <span className="text-xs font-medium">Top Speed</span>
                <span className="text-base">{car.performance.topSpeed} mph</span>
              </div>
            </div>
            
            <p className="text-muted-foreground mb-8">{car.description.short}</p>
            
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
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="flex-1">
                <ShoppingBag size={16} className="mr-2" />
                Request Information
              </Button>
              
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => setShowComparison(true)}
              >
                <PlusCircle size={16} className="mr-2" />
                Compare
              </Button>
            </div>
          </div>
        </div>
        
        <Tabs defaultValue="overview" className="mb-16">
          <TabsList className="mb-8">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="specifications">Specifications</TabsTrigger>
            <TabsTrigger value="features">Features</TabsTrigger>
            {car.description.heritage && (
              <TabsTrigger value="heritage">Heritage</TabsTrigger>
            )}
          </TabsList>
          
          <TabsContent value="overview" className="space-y-6">
            <div>
              <h2 className="text-2xl font-serif mb-4">Overview</h2>
              <p className="text-muted-foreground leading-relaxed">{car.description.full}</p>
            </div>
            
            {car.exclusivity.limitedEdition && (
              <div>
                <h3 className="text-xl font-serif mb-2">Exclusivity</h3>
                <p className="text-muted-foreground leading-relaxed mb-2">
                  This is a limited edition model with only {car.exclusivity.totalProduction} units produced worldwide.
                </p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  {car.exclusivity.specialFeatures?.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </div>
            )}
            
            {car.awards && car.awards.length > 0 && (
              <div>
                <h3 className="text-xl font-serif mb-2">Awards</h3>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  {car.awards.map((award, index) => (
                    <li key={index}>{award}</li>
                  ))}
                </ul>
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="specifications">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h2 className="text-2xl font-serif mb-4">Engine & Performance</h2>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium">Engine</h4>
                    <p className="text-muted-foreground">{car.specifications.engine}</p>
                  </div>
                  <Separator />
                  
                  <div>
                    <h4 className="text-sm font-medium">Horsepower</h4>
                    <p className="text-muted-foreground">{car.performance.horsepower} HP</p>
                  </div>
                  <Separator />
                  
                  <div>
                    <h4 className="text-sm font-medium">Torque</h4>
                    <p className="text-muted-foreground">{car.performance.torque} lb-ft</p>
                  </div>
                  <Separator />
                  
                  <div>
                    <h4 className="text-sm font-medium">Acceleration (0-60 mph)</h4>
                    <p className="text-muted-foreground">{car.performance.acceleration} seconds</p>
                  </div>
                  <Separator />
                  
                  <div>
                    <h4 className="text-sm font-medium">Top Speed</h4>
                    <p className="text-muted-foreground">{car.performance.topSpeed} mph</p>
                  </div>
                </div>
              </div>
              
              <div>
                <h2 className="text-2xl font-serif mb-4">Transmission & Drivetrain</h2>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium">Transmission</h4>
                    <p className="text-muted-foreground">{car.specifications.transmission}</p>
                  </div>
                  <Separator />
                  
                  <div>
                    <h4 className="text-sm font-medium">Drivetrain</h4>
                    <p className="text-muted-foreground">{car.specifications.drivetrain}</p>
                  </div>
                  <Separator />
                  
                  <div>
                    <h4 className="text-sm font-medium">Fuel Type</h4>
                    <p className="text-muted-foreground">{car.specifications.fuelType}</p>
                  </div>
                  <Separator />
                  
                  <div>
                    <h4 className="text-sm font-medium">Fuel Economy</h4>
                    <p className="text-muted-foreground">{car.specifications.fuelEconomy}</p>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="features">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h2 className="text-2xl font-serif mb-4">Interior Materials</h2>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  {car.luxury.interiorMaterials.map((material, index) => (
                    <li key={index}>{material}</li>
                  ))}
                </ul>
                
                <h2 className="text-2xl font-serif mt-8 mb-4">Comfort Features</h2>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  {car.luxury.comfortFeatures.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h2 className="text-2xl font-serif mb-4">Technology</h2>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  {car.luxury.technology.map((tech, index) => (
                    <li key={index}>{tech}</li>
                  ))}
                </ul>
                
                {car.exclusivity.specialFeatures && (
                  <>
                    <h2 className="text-2xl font-serif mt-8 mb-4">Special Features</h2>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                      {car.exclusivity.specialFeatures.map((feature, index) => (
                        <li key={index}>{feature}</li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </div>
          </TabsContent>
          
          {car.description.heritage && (
            <TabsContent value="heritage">
              <div>
                <h2 className="text-2xl font-serif mb-4">Heritage & Legacy</h2>
                <p className="text-muted-foreground leading-relaxed">{car.description.heritage}</p>
              </div>
            </TabsContent>
          )}
        </Tabs>
        
        <div>
          <h2 className="text-2xl font-serif mb-6">Available Colors</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-medium mb-4">Exterior</h3>
              <div className="grid grid-cols-2 gap-4">
                {car.colors.exterior.map((color) => (
                  <div key={color.name} className="flex items-center p-3 border border-border rounded-lg">
                    <div 
                      className="w-10 h-10 rounded-full mr-3"
                      style={{ backgroundColor: color.hexCode }}
                    ></div>
                    <div>
                      <p className="text-sm font-medium">{color.name}</p>
                      {color.premium && (
                        <span className="text-xs text-primary">Premium</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-medium mb-4">Interior</h3>
              <div className="grid grid-cols-2 gap-4">
                {car.colors.interior.map((color) => (
                  <div key={color.name} className="flex items-center p-3 border border-border rounded-lg">
                    <div 
                      className="w-10 h-10 rounded-full mr-3"
                      style={{ backgroundColor: color.hexCode }}
                    ></div>
                    <div>
                      <p className="text-sm font-medium">{color.name}</p>
                      <span className="text-xs text-muted-foreground">{color.material}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}