"use client"

import React from 'react'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { cars, formatPrice } from '@/lib/data'
import { Car } from '@/lib/types'
import { X, Check, Zap, Gauge, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { 
  Dialog,
  DialogContent,
  DialogTitle,
  DialogHeader,
  DialogFooter
} from '@/components/ui/dialog'
import { Separator } from '@/components/ui/separator'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface CarComparisonProps {
  car: Car
  onClose: () => void
}

export default function CarComparison({ car, onClose }: CarComparisonProps) {
  const [isOpen, setIsOpen] = useState(true)
  const [selectedCar, setSelectedCar] = useState<Car | null>(null)
  const [comparisonCars, setComparisonCars] = useState<Car[]>([car])
  
  const otherCars = cars.filter(c => c.id !== car.id)
  
  useEffect(() => {
    if (!isOpen) {
      setTimeout(onClose, 300)
    }
  }, [isOpen, onClose])
  
  const handleAddCar = () => {
    if (selectedCar && comparisonCars.length < 3) {
      setComparisonCars(prev => [...prev, selectedCar])
      setSelectedCar(null)
    }
  }
  
  const handleRemoveCar = (carId: string) => {
    if (carId === car.id) return // Don't remove the original car
    setComparisonCars(prev => prev.filter(c => c.id !== carId))
  }
  
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="max-w-5xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-serif">Compare Vehicles</DialogTitle>
        </DialogHeader>
        
        <div className="mt-4 mb-6 flex items-center space-x-4">
          {comparisonCars.length < 3 && (
            <>
              <Select
                value={selectedCar?.id || ""}
                onValueChange={(value) => {
                  const selected = otherCars.find(c => c.id === value)
                  if (selected) setSelectedCar(selected)
                }}
              >
                <SelectTrigger className="w-[240px]">
                  <SelectValue placeholder="Select a vehicle" />
                </SelectTrigger>
                <SelectContent>
                  {otherCars
                    .filter(c => !comparisonCars.some(cc => cc.id === c.id))
                    .map(car => (
                      <SelectItem key={car.id} value={car.id}>
                        {car.brand} {car.model}
                      </SelectItem>
                    ))
                  }
                </SelectContent>
              </Select>
              
              <Button 
                onClick={handleAddCar}
                disabled={!selectedCar}
              >
                Add to Comparison
              </Button>
            </>
          )}
        </div>
        
        <div className="max-h-[60vh] overflow-y-auto pr-4 -mr-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {comparisonCars.map((car, index) => (
              <div key={car.id} className="relative">
                {car.id !== comparisonCars[0].id && (
                  <button
                    onClick={() => handleRemoveCar(car.id)}
                    className="absolute -right-2 -top-2 bg-muted z-10 rounded-full p-1"
                    aria-label="Remove from comparison"
                  >
                    <X size={16} />
                  </button>
                )}
                
                <div className="flex flex-col h-full">
                  <div className="relative aspect-video overflow-hidden rounded-lg mb-4">
                    <Image
                      src={car.images.main}
                      alt={`${car.brand} ${car.model}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                  
                  <h3 className="text-lg font-medium mb-1">{car.model}</h3>
                  <p className="text-muted-foreground mb-2">{car.brand}</p>
                  
                  <p className="font-medium mb-4">{formatPrice(car.price)}</p>
                  
                  <Link 
                    href={`/cars/${car.id}`}
                    className="text-primary text-sm hover:underline mb-4"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
          
          <Separator className="my-8" />
          
          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-medium mb-4">Performance</h3>
              
              <div className="grid grid-cols-4 gap-4">
                <div className="col-span-1"></div>
                {comparisonCars.map(car => (
                  <div key={`${car.id}-perf-header`} className="col-span-1 text-center">
                    <span className="text-sm font-medium">{car.brand} {car.model}</span>
                  </div>
                ))}
              </div>
              
              <Separator className="my-2" />
              
              <div className="grid grid-cols-4 gap-4 items-center">
                <div className="col-span-1">
                  <span className="text-sm flex items-center">
                    <Gauge size={14} className="mr-2 text-primary" />
                    Horsepower
                  </span>
                </div>
                {comparisonCars.map(car => (
                  <div key={`${car.id}-hp`} className="col-span-1 text-center">
                    <span className="text-sm">{car.performance.horsepower} HP</span>
                  </div>
                ))}
              </div>
              
              <Separator className="my-2" />
              
              <div className="grid grid-cols-4 gap-4 items-center">
                <div className="col-span-1">
                  <span className="text-sm flex items-center">
                    <Clock size={14} className="mr-2 text-primary" />
                    0-60 mph
                  </span>
                </div>
                {comparisonCars.map(car => (
                  <div key={`${car.id}-accel`} className="col-span-1 text-center">
                    <span className="text-sm">{car.performance.acceleration}s</span>
                  </div>
                ))}
              </div>
              
              <Separator className="my-2" />
              
              <div className="grid grid-cols-4 gap-4 items-center">
                <div className="col-span-1">
                  <span className="text-sm flex items-center">
                    <Zap size={14} className="mr-2 text-primary" />
                    Top Speed
                  </span>
                </div>
                {comparisonCars.map(car => (
                  <div key={`${car.id}-speed`} className="col-span-1 text-center">
                    <span className="text-sm">{car.performance.topSpeed} mph</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-medium mb-4">Specifications</h3>
              
              <div className="grid grid-cols-4 gap-4">
                <div className="col-span-1"></div>
                {comparisonCars.map(car => (
                  <div key={`${car.id}-spec-header`} className="col-span-1 text-center">
                    <span className="text-sm font-medium">{car.brand} {car.model}</span>
                  </div>
                ))}
              </div>
              
              <Separator className="my-2" />
              
              <div className="grid grid-cols-4 gap-4 items-center">
                <div className="col-span-1">
                  <span className="text-sm">Engine</span>
                </div>
                {comparisonCars.map(car => (
                  <div key={`${car.id}-engine`} className="col-span-1 text-center">
                    <span className="text-sm">{car.specifications.engine}</span>
                  </div>
                ))}
              </div>
              
              <Separator className="my-2" />
              
              <div className="grid grid-cols-4 gap-4 items-center">
                <div className="col-span-1">
                  <span className="text-sm">Transmission</span>
                </div>
                {comparisonCars.map(car => (
                  <div key={`${car.id}-trans`} className="col-span-1 text-center">
                    <span className="text-sm">{car.specifications.transmission}</span>
                  </div>
                ))}
              </div>
              
              <Separator className="my-2" />
              
              <div className="grid grid-cols-4 gap-4 items-center">
                <div className="col-span-1">
                  <span className="text-sm">Drivetrain</span>
                </div>
                {comparisonCars.map(car => (
                  <div key={`${car.id}-drive`} className="col-span-1 text-center">
                    <span className="text-sm">{car.specifications.drivetrain}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-medium mb-4">Luxury Features</h3>
              
              <div className="grid grid-cols-4 gap-4">
                <div className="col-span-1"></div>
                {comparisonCars.map(car => (
                  <div key={`${car.id}-lux-header`} className="col-span-1 text-center">
                    <span className="text-sm font-medium">{car.brand} {car.model}</span>
                  </div>
                ))}
              </div>
              
              {/* Combine all unique luxury features */}
              {(() => {
                const allFeatures = new Set<string>()
                comparisonCars.forEach(car => {
                  car.luxury.comfortFeatures.forEach(feature => allFeatures.add(feature))
                })
                
                return Array.from(allFeatures).map((feature, index) => (
                  <React.Fragment key={`feature-${index}`}>
                    <Separator className="my-2" />
                    <div className="grid grid-cols-4 gap-4 items-center">
                      <div className="col-span-1">
                        <span className="text-sm">{feature}</span>
                      </div>
                      {comparisonCars.map(car => (
                        <div key={`${car.id}-${feature}`} className="col-span-1 text-center">
                          {car.luxury.comfortFeatures.some(f => f === feature) ? (
                            <Check size={16} className="mx-auto text-green-500" />
                          ) : (
                            <X size={16} className="mx-auto text-muted-foreground" />
                          )}
                        </div>
                      ))}
                    </div>
                  </React.Fragment>
                ))
              })()}
            </div>
          </div>
        </div>
        
        <DialogFooter>
          <Button onClick={() => setIsOpen(false)}>Close Comparison</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}