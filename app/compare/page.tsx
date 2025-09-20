"use client"

import { useState, useEffect } from 'react'
import { cars } from '@/lib/data'
import { Car } from '@/lib/types'
import ComparisonTable from '@/components/comparison-table'
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from '@/components/ui/button'
import { PlusCircle, Trash2 } from 'lucide-react'

export default function ComparePage() {
  const [selectedCars, setSelectedCars] = useState<Car[]>([])
  const [selectedCarId, setSelectedCarId] = useState<string>("")
  
  const handleAddCar = () => {
    if (selectedCarId && selectedCars.length < 3) {
      const car = cars.find(c => c.id === selectedCarId)
      if (car && !selectedCars.some(c => c.id === car.id)) {
        setSelectedCars(prev => [...prev, car])
        setSelectedCarId("")
      }
    }
  }
  
  const handleRemoveCar = (carId: string) => {
    setSelectedCars(prev => prev.filter(car => car.id !== carId))
  }
  
  const availableCars = cars.filter(car => 
    !selectedCars.some(selected => selected.id === car.id)
  )
  
  return (
    <div className="pt-24 pb-24">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-serif mb-4">Compare Vehicles</h1>
          <p className="text-muted-foreground max-w-3xl">
            Select up to three vehicles to compare their specifications, features, and performance side by side.
          </p>
        </div>
        
        <div className="mb-8 flex flex-col md:flex-row items-start md:items-center gap-4">
          <Select
            value={selectedCarId}
            onValueChange={setSelectedCarId}
          >
            <SelectTrigger className="w-full md:w-[300px]">
              <SelectValue placeholder="Select a vehicle" />
            </SelectTrigger>
            <SelectContent>
              {availableCars.map(car => (
                <SelectItem key={car.id} value={car.id}>
                  {car.brand} {car.model}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Button 
            onClick={handleAddCar}
            disabled={!selectedCarId || selectedCars.length >= 3}
          >
            <PlusCircle size={16} className="mr-2" />
            Add to Comparison
          </Button>
          
          {selectedCars.length > 0 && (
            <Button 
              variant="outline" 
              onClick={() => setSelectedCars([])}
              className="ml-auto"
            >
              <Trash2 size={16} className="mr-2" />
              Clear All
            </Button>
          )}
        </div>
        
        {selectedCars.length === 0 ? (
          <div className="bg-card border border-border rounded-lg p-12 text-center">
            <h3 className="text-xl font-medium mb-2">Select Vehicles to Compare</h3>
            <p className="text-muted-foreground mb-6">
              Add up to three vehicles to see a detailed comparison of their specifications and features.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
              {[1, 2, 3].map(index => (
                <div 
                  key={index} 
                  className="border border-dashed border-border rounded-lg h-48 flex items-center justify-center text-muted-foreground"
                >
                  Vehicle {index}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <ComparisonTable cars={selectedCars} onRemove={handleRemoveCar} />
        )}
      </div>
    </div>
  )
}