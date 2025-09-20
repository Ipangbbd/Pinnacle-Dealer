import { Fragment } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Car } from '@/lib/types'
import { formatPrice } from '@/lib/data'
import { Trash2, Check, X, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

interface ComparisonTableProps {
  cars: Car[]
  onRemove: (carId: string) => void
}

export default function ComparisonTable({ cars, onRemove }: ComparisonTableProps) {
  // Combine all unique luxury features
  const allComfortFeatures = new Set<string>()
  const allTechnology = new Set<string>()
  
  cars.forEach(car => {
    car.luxury.comfortFeatures.forEach(feature => allComfortFeatures.add(feature))
    car.luxury.technology.forEach(tech => allTechnology.add(tech))
  })
  
  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="grid grid-cols-4 gap-4">
        <div className="col-span-1 p-6">
          <h3 className="text-lg font-medium mb-6">Vehicle</h3>
          <div className="h-64"></div>
        </div>
        
        {cars.map((car, index) => (
          <div key={car.id} className="col-span-1 p-6 relative">
            <button
              onClick={() => onRemove(car.id)}
              className="absolute top-4 right-4 text-muted-foreground hover:text-primary transition-colors"
              aria-label={`Remove ${car.brand} ${car.model} from comparison`}
            >
              <Trash2 size={16} />
            </button>
            
            <div className="relative h-40 mb-4 overflow-hidden rounded-lg">
              <Image
                src={car.images.main}
                alt={`${car.brand} ${car.model}`}
                fill
                className="object-cover"
              />
            </div>
            
            <h4 className="text-base font-medium">{car.model}</h4>
            <p className="text-sm text-muted-foreground mb-2">{car.brand}</p>
            <p className="text-sm font-medium mb-4">{formatPrice(car.price)}</p>
            
            <Link 
              href={`/cars/${car.id}`}
              className="text-primary text-sm hover:underline inline-flex items-center"
            >
              View Details
              <ExternalLink size={12} className="ml-1" />
            </Link>
          </div>
        ))}
      </div>
      
      <Separator />
      
      {/* Performance Section */}
      <div>
        <div className="grid grid-cols-4 gap-4">
          <div className="col-span-1 p-6">
            <h3 className="text-lg font-medium">Performance</h3>
          </div>
          
          {Array(3 - cars.length).fill(0).map((_, i) => (
            <div key={`empty-perf-${i}`} className="col-span-1 p-6">
              <div className="border border-dashed border-border rounded-lg h-20 flex items-center justify-center text-muted-foreground">
                Add Vehicle
              </div>
            </div>
          ))}
        </div>
        
        <Separator />
        
        {/* Horsepower */}
        <div className="grid grid-cols-4 gap-4">
          <div className="col-span-1 p-6 bg-muted/20">
            <span className="text-sm font-medium">Horsepower</span>
          </div>
          
          {cars.map(car => (
            <div key={`${car.id}-hp`} className="col-span-1 p-6 bg-muted/20">
              <span className="text-sm">{car.performance.horsepower} HP</span>
            </div>
          ))}
          
          {Array(3 - cars.length).fill(0).map((_, i) => (
            <div key={`empty-hp-${i}`} className="col-span-1 p-6 bg-muted/20"></div>
          ))}
        </div>
        
        <Separator />
        
        {/* Torque */}
        <div className="grid grid-cols-4 gap-4">
          <div className="col-span-1 p-6">
            <span className="text-sm font-medium">Torque</span>
          </div>
          
          {cars.map(car => (
            <div key={`${car.id}-torque`} className="col-span-1 p-6">
              <span className="text-sm">{car.performance.torque} lb-ft</span>
            </div>
          ))}
          
          {Array(3 - cars.length).fill(0).map((_, i) => (
            <div key={`empty-torque-${i}`} className="col-span-1 p-6"></div>
          ))}
        </div>
        
        <Separator />
        
        {/* Acceleration */}
        <div className="grid grid-cols-4 gap-4">
          <div className="col-span-1 p-6 bg-muted/20">
            <span className="text-sm font-medium">0-60 mph</span>
          </div>
          
          {cars.map(car => (
            <div key={`${car.id}-accel`} className="col-span-1 p-6 bg-muted/20">
              <span className="text-sm">{car.performance.acceleration} seconds</span>
            </div>
          ))}
          
          {Array(3 - cars.length).fill(0).map((_, i) => (
            <div key={`empty-accel-${i}`} className="col-span-1 p-6 bg-muted/20"></div>
          ))}
        </div>
        
        <Separator />
        
        {/* Top Speed */}
        <div className="grid grid-cols-4 gap-4">
          <div className="col-span-1 p-6">
            <span className="text-sm font-medium">Top Speed</span>
          </div>
          
          {cars.map(car => (
            <div key={`${car.id}-speed`} className="col-span-1 p-6">
              <span className="text-sm">{car.performance.topSpeed} mph</span>
            </div>
          ))}
          
          {Array(3 - cars.length).fill(0).map((_, i) => (
            <div key={`empty-speed-${i}`} className="col-span-1 p-6"></div>
          ))}
        </div>
      </div>
      
      <Separator />
      
      {/* Specifications Section */}
      <div>
        <div className="grid grid-cols-4 gap-4">
          <div className="col-span-1 p-6">
            <h3 className="text-lg font-medium">Specifications</h3>
          </div>
          
          {Array(3 - cars.length).fill(0).map((_, i) => (
            <div key={`empty-spec-${i}`} className="col-span-1 p-6"></div>
          ))}
        </div>
        
        <Separator />
        
        {/* Engine */}
        <div className="grid grid-cols-4 gap-4">
          <div className="col-span-1 p-6 bg-muted/20">
            <span className="text-sm font-medium">Engine</span>
          </div>
          
          {cars.map(car => (
            <div key={`${car.id}-engine`} className="col-span-1 p-6 bg-muted/20">
              <span className="text-sm">{car.specifications.engine}</span>
            </div>
          ))}
          
          {Array(3 - cars.length).fill(0).map((_, i) => (
            <div key={`empty-engine-${i}`} className="col-span-1 p-6 bg-muted/20"></div>
          ))}
        </div>
        
        <Separator />
        
        {/* Transmission */}
        <div className="grid grid-cols-4 gap-4">
          <div className="col-span-1 p-6">
            <span className="text-sm font-medium">Transmission</span>
          </div>
          
          {cars.map(car => (
            <div key={`${car.id}-trans`} className="col-span-1 p-6">
              <span className="text-sm">{car.specifications.transmission}</span>
            </div>
          ))}
          
          {Array(3 - cars.length).fill(0).map((_, i) => (
            <div key={`empty-trans-${i}`} className="col-span-1 p-6"></div>
          ))}
        </div>
        
        <Separator />
        
        {/* Drivetrain */}
        <div className="grid grid-cols-4 gap-4">
          <div className="col-span-1 p-6 bg-muted/20">
            <span className="text-sm font-medium">Drivetrain</span>
          </div>
          
          {cars.map(car => (
            <div key={`${car.id}-drive`} className="col-span-1 p-6 bg-muted/20">
              <span className="text-sm">{car.specifications.drivetrain}</span>
            </div>
          ))}
          
          {Array(3 - cars.length).fill(0).map((_, i) => (
            <div key={`empty-drive-${i}`} className="col-span-1 p-6 bg-muted/20"></div>
          ))}
        </div>
        
        <Separator />
        
        {/* Fuel Type */}
        <div className="grid grid-cols-4 gap-4">
          <div className="col-span-1 p-6">
            <span className="text-sm font-medium">Fuel Type</span>
          </div>
          
          {cars.map(car => (
            <div key={`${car.id}-fuel`} className="col-span-1 p-6">
              <span className="text-sm">{car.specifications.fuelType}</span>
            </div>
          ))}
          
          {Array(3 - cars.length).fill(0).map((_, i) => (
            <div key={`empty-fuel-${i}`} className="col-span-1 p-6"></div>
          ))}
        </div>
      </div>
      
      <Separator />
      
      {/* Comfort Features Section */}
      <div>
        <div className="grid grid-cols-4 gap-4">
          <div className="col-span-1 p-6">
            <h3 className="text-lg font-medium">Comfort Features</h3>
          </div>
          
          {Array(3 - cars.length).fill(0).map((_, i) => (
            <div key={`empty-comfort-${i}`} className="col-span-1 p-6"></div>
          ))}
        </div>
        
        {Array.from(allComfortFeatures).map((feature, index) => (
          <Fragment key={`feature-${index}`}>
            <Separator />
            <div className="grid grid-cols-4 gap-4">
              <div className={`col-span-1 p-6 ${index % 2 === 0 ? 'bg-muted/20' : ''}`}>
                <span className="text-sm font-medium">{feature}</span>
              </div>
              
              {cars.map(car => (
                <div key={`${car.id}-${feature}`} className={`col-span-1 p-6 ${index % 2 === 0 ? 'bg-muted/20' : ''}`}>
                  {car.luxury.comfortFeatures.includes(feature) ? (
                    <Check size={16} className="text-green-500" />
                  ) : (
                    <X size={16} className="text-muted-foreground" />
                  )}
                </div>
              ))}
              
              {Array(3 - cars.length).fill(0).map((_, i) => (
                <div key={`empty-feat-${index}-${i}`} className={`col-span-1 p-6 ${index % 2 === 0 ? 'bg-muted/20' : ''}`}></div>
              ))}
            </div>
          </Fragment>
        ))}
      </div>
      
      <Separator />
      
      {/* Technology Section */}
      <div>
        <div className="grid grid-cols-4 gap-4">
          <div className="col-span-1 p-6">
            <h3 className="text-lg font-medium">Technology</h3>
          </div>
          
          {Array(3 - cars.length).fill(0).map((_, i) => (
            <div key={`empty-tech-${i}`} className="col-span-1 p-6"></div>
          ))}
        </div>
        
        {Array.from(allTechnology).map((tech, index) => (
          <Fragment key={`tech-${index}`}>
            <Separator />
            <div className="grid grid-cols-4 gap-4">
              <div className={`col-span-1 p-6 ${index % 2 === 0 ? 'bg-muted/20' : ''}`}>
                <span className="text-sm font-medium">{tech}</span>
              </div>
              
              {cars.map(car => (
                <div key={`${car.id}-${tech}`} className={`col-span-1 p-6 ${index % 2 === 0 ? 'bg-muted/20' : ''}`}>
                  {car.luxury.technology.includes(tech) ? (
                    <Check size={16} className="text-green-500" />
                  ) : (
                    <X size={16} className="text-muted-foreground" />
                  )}
                </div>
              ))}
              
              {Array(3 - cars.length).fill(0).map((_, i) => (
                <div key={`empty-tech-${index}-${i}`} className={`col-span-1 p-6 ${index % 2 === 0 ? 'bg-muted/20' : ''}`}></div>
              ))}
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  )
}