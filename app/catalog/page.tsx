"use client"

import { useState, useEffect } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { cars, getFilterOptions } from '@/lib/data'
import { FilterOptions, SortOption, Car } from '@/lib/types'
import CatalogFilters from '@/components/catalog-filters'
import CarGrid from '@/components/car-grid'
import { Loader2 } from 'lucide-react'

export default function CatalogPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [filteredCars, setFilteredCars] = useState<Car[]>([])
  const [sort, setSort] = useState<SortOption>('price-desc')
  
  const filterOptions = getFilterOptions()
  
  const [filters, setFilters] = useState<FilterOptions>({
    brands: [],
    priceRange: filterOptions.priceRange,
    years: [],
    performance: {}
  })
  
  // Initialize filters from URL params
  useEffect(() => {
    const brandParam = searchParams.get('brand')
    if (brandParam) {
      setFilters(prev => ({
        ...prev,
        brands: [brandParam]
      }))
    }
    
    const sortParam = searchParams.get('sort') as SortOption
    if (sortParam) {
      setSort(sortParam)
    }
    
    setIsLoading(false)
  }, [searchParams])
  
  // Apply filters and sorting
  useEffect(() => {
    let result = [...cars]
    
    // Apply brand filter
    if (filters.brands.length > 0) {
      result = result.filter(car => filters.brands.includes(car.brand))
    }
    
    // Apply price range filter
    result = result.filter(
      car => car.price >= filters.priceRange[0] && car.price <= filters.priceRange[1]
    )
    
    // Apply year filter
    if (filters.years.length > 0) {
      result = result.filter(car => filters.years.includes(car.year))
    }
    
    // Apply performance filters
    if (filters.performance.minHorsepower) {
      result = result.filter(car => car.performance.horsepower >= (filters.performance.minHorsepower || 0))
    }
    
    if (filters.performance.maxAcceleration) {
      result = result.filter(car => car.performance.acceleration <= (filters.performance.maxAcceleration || 10))
    }
    
    // Apply interior materials filter
    if (filters.luxury?.interiorMaterials && filters.luxury.interiorMaterials.length > 0) {
      result = result.filter(car => 
        filters.luxury?.interiorMaterials?.some(material => 
          car.luxury.interiorMaterials.some(m => m.toLowerCase().includes(material.toLowerCase()))
        )
      )
    }
    
    // Apply technology filter
    if (filters.luxury?.technology && filters.luxury.technology.length > 0) {
      result = result.filter(car => 
        filters.luxury?.technology?.some(tech => 
          car.luxury.technology.some(t => t.toLowerCase().includes(tech.toLowerCase()))
        )
      )
    }
    
    // Apply tags filter
    if (filters.tags && filters.tags.length > 0) {
      result = result.filter(car => 
        filters.tags?.some(tag => car.tags.includes(tag))
      )
    }
    
    // Apply sorting
    switch (sort) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        result.sort((a, b) => b.price - a.price)
        break
      case 'year-desc':
        result.sort((a, b) => b.year - a.year)
        break
      case 'performance':
        result.sort((a, b) => b.performance.horsepower - a.performance.horsepower)
        break
      case 'exclusivity':
        result.sort((a, b) => {
          const aExclusive = a.exclusivity.limitedEdition ? 1 : 0
          const bExclusive = b.exclusivity.limitedEdition ? 1 : 0
          return bExclusive - aExclusive
        })
        break
    }
    
    setFilteredCars(result)
    
    // Update URL with brand filter
    if (filters.brands.length === 1) {
      router.push(`/catalog?brand=${filters.brands[0]}${sort ? `&sort=${sort}` : ''}`)
    } else if (sort) {
      router.push(`/catalog?sort=${sort}`)
    } else {
      router.push('/catalog')
    }
    
  }, [filters, sort, router])
  
  const handleFilterChange = (newFilters: FilterOptions) => {
    setFilters(newFilters)
  }
  
  const handleSortChange = (newSort: SortOption) => {
    setSort(newSort)
  }
  
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }
  
  return (
    <div className="pt-24 pb-24">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-serif mb-4">Luxury Catalog</h1>
          <p className="text-muted-foreground max-w-3xl">
            Explore our curated selection of the world's most prestigious automobiles, representing the pinnacle of engineering, design, and luxury.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <CatalogFilters 
              filters={filters} 
              filterOptions={filterOptions} 
              onFilterChange={handleFilterChange}
              sort={sort}
              onSortChange={handleSortChange}
            />
          </div>
          
          <div className="lg:col-span-3">
            <CarGrid cars={filteredCars} />
          </div>
        </div>
      </div>
    </div>
  )
}