import { Car } from '@/lib/types'
import CarCard from './car-card'

interface CarGridProps {
  cars: Car[]
}

export default function CarGrid({ cars }: CarGridProps) {
  if (cars.length === 0) {
    return (
      <div className="py-12 px-4 text-center">
        <h3 className="text-xl font-medium mb-2">No vehicles found</h3>
        <p className="text-muted-foreground">
          Try adjusting your filters to find what you're looking for.
        </p>
      </div>
    )
  }
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
      {cars.map(car => (
        <CarCard key={car.id} car={car} />
      ))}
    </div>
  )
}