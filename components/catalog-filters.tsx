"use client"

import { useState } from 'react'
import { FilterOptions, SortOption } from '@/lib/types'
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '@/components/ui/accordion'
import { Slider } from '@/components/ui/slider'
import { Checkbox } from '@/components/ui/checkbox'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { formatPrice } from '@/lib/data'
import { ChevronDown, Filter, X } from 'lucide-react'

interface CatalogFiltersProps {
  filters: FilterOptions
  filterOptions: {
    brands: string[]
    priceRange: [number, number]
    years: number[]
    luxury: {
      interiorMaterials: string[]
      technology: string[]
    }
    tags: string[]
  }
  onFilterChange: (filters: FilterOptions) => void
  sort: SortOption
  onSortChange: (sort: SortOption) => void
}

export default function CatalogFilters({ 
  filters, 
  filterOptions, 
  onFilterChange,
  sort,
  onSortChange
}: CatalogFiltersProps) {
  const [isOpen, setIsOpen] = useState(false)
  
  const handleBrandChange = (brand: string, checked: boolean) => {
    const updatedBrands = checked 
      ? [...filters.brands, brand]
      : filters.brands.filter(b => b !== brand)
      
    onFilterChange({
      ...filters,
      brands: updatedBrands
    })
  }
  
  const handleYearChange = (year: number, checked: boolean) => {
    const updatedYears = checked 
      ? [...filters.years, year]
      : filters.years.filter(y => y !== year)
      
    onFilterChange({
      ...filters,
      years: updatedYears
    })
  }
  
  const handlePriceChange = (values: number[]) => {
    onFilterChange({
      ...filters,
      priceRange: [values[0], values[1]] as [number, number]
    })
  }
  
  const handleMaterialChange = (material: string, checked: boolean) => {
    const currentMaterials = filters.luxury?.interiorMaterials || []
    const updatedMaterials = checked
      ? [...currentMaterials, material]
      : currentMaterials.filter(m => m !== material)
      
    onFilterChange({
      ...filters,
      luxury: {
        ...filters.luxury,
        interiorMaterials: updatedMaterials
      }
    })
  }
  
  const handleTagChange = (tag: string, checked: boolean) => {
    const currentTags = filters.tags || []
    const updatedTags = checked
      ? [...currentTags, tag]
      : currentTags.filter(t => t !== tag)
      
    onFilterChange({
      ...filters,
      tags: updatedTags
    })
  }
  
  const handleHorsepowerChange = (values: number[]) => {
    onFilterChange({
      ...filters,
      performance: {
        ...filters.performance,
        minHorsepower: values[0]
      }
    })
  }
  
  const handleAccelerationChange = (values: number[]) => {
    onFilterChange({
      ...filters,
      performance: {
        ...filters.performance,
        maxAcceleration: values[0]
      }
    })
  }
  
  const clearAllFilters = () => {
    onFilterChange({
      brands: [],
      priceRange: filterOptions.priceRange,
      years: [],
      performance: {}
    })
  }
  
  // Count active filters
  const activeFilterCount = 
    filters.brands.length + 
    (filters.years.length) + 
    (filters.performance.minHorsepower ? 1 : 0) +
    (filters.performance.maxAcceleration ? 1 : 0) +
    (filters.luxury?.interiorMaterials?.length || 0) +
    (filters.luxury?.technology?.length || 0) +
    (filters.tags?.length || 0)

  return (
    <>
      <div className="bg-card rounded-lg border border-border p-6 sticky top-24">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-medium">Filters</h2>
          {activeFilterCount > 0 && (
            <button 
              onClick={clearAllFilters}
              className="text-sm flex items-center text-muted-foreground hover:text-primary transition-colors"
            >
              <X size={14} className="mr-1" />
              Clear all
            </button>
          )}
        </div>
        
        <div className="lg:hidden mb-6">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-full flex items-center justify-between bg-muted p-3 rounded-md"
          >
            <span className="flex items-center">
              <Filter size={16} className="mr-2" />
              {activeFilterCount > 0 ? `${activeFilterCount} filters applied` : 'Show filters'}
            </span>
            <ChevronDown size={16} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
          </button>
        </div>
        
        <div className={`space-y-6 ${isOpen ? 'block' : 'hidden lg:block'}`}>
          <div>
            <h3 className="text-sm font-medium mb-3">Sort By</h3>
            <RadioGroup 
              value={sort} 
              onValueChange={(value) => onSortChange(value as SortOption)}
              className="space-y-2"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="price-desc" id="price-desc" />
                <Label htmlFor="price-desc" className="text-sm cursor-pointer">Price: High to Low</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="price-asc" id="price-asc" />
                <Label htmlFor="price-asc" className="text-sm cursor-pointer">Price: Low to High</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="year-desc" id="year-desc" />
                <Label htmlFor="year-desc" className="text-sm cursor-pointer">Newest First</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="performance" id="performance" />
                <Label htmlFor="performance" className="text-sm cursor-pointer">Performance</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="exclusivity" id="exclusivity" />
                <Label htmlFor="exclusivity" className="text-sm cursor-pointer">Exclusivity</Label>
              </div>
            </RadioGroup>
          </div>
          
          <Accordion type="multiple" defaultValue={['brands', 'price']}>
            <AccordionItem value="brands">
              <AccordionTrigger className="text-sm font-medium">Brands</AccordionTrigger>
              <AccordionContent>
                <div className="space-y-2 pt-2">
                  {filterOptions.brands.map(brand => (
                    <div key={brand} className="flex items-center space-x-2">
                      <Checkbox 
                        id={`brand-${brand}`}
                        checked={filters.brands.includes(brand)}
                        onCheckedChange={(checked) => handleBrandChange(brand, checked as boolean)}
                      />
                      <label 
                        htmlFor={`brand-${brand}`}
                        className="text-sm cursor-pointer"
                      >
                        {brand}
                      </label>
                    </div>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="price">
              <AccordionTrigger className="text-sm font-medium">Price Range</AccordionTrigger>
              <AccordionContent>
                <div className="pt-6 pb-2">
                  <Slider
                    defaultValue={[filterOptions.priceRange[0], filterOptions.priceRange[1]]}
                    min={filterOptions.priceRange[0]}
                    max={filterOptions.priceRange[1]}
                    step={10000}
                    value={[filters.priceRange[0], filters.priceRange[1]]}
                    onValueChange={handlePriceChange}
                  />
                  <div className="flex justify-between mt-2 text-sm text-muted-foreground">
                    <span>{formatPrice(filters.priceRange[0])}</span>
                    <span>{formatPrice(filters.priceRange[1])}</span>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="years">
              <AccordionTrigger className="text-sm font-medium">Year</AccordionTrigger>
              <AccordionContent>
                <div className="space-y-2 pt-2">
                  {filterOptions.years.map(year => (
                    <div key={year} className="flex items-center space-x-2">
                      <Checkbox 
                        id={`year-${year}`}
                        checked={filters.years.includes(year)}
                        onCheckedChange={(checked) => handleYearChange(year, checked as boolean)}
                      />
                      <label 
                        htmlFor={`year-${year}`}
                        className="text-sm cursor-pointer"
                      >
                        {year}
                      </label>
                    </div>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="performance">
              <AccordionTrigger className="text-sm font-medium">Performance</AccordionTrigger>
              <AccordionContent>
                <div className="space-y-6 pt-2">
                  <div>
                    <label className="text-sm mb-4 block">Minimum Horsepower</label>
                    <Slider
                      defaultValue={[400]}
                      min={400}
                      max={1600}
                      step={50}
                      value={[filters.performance.minHorsepower || 400]}
                      onValueChange={handleHorsepowerChange}
                    />
                    <div className="flex justify-between mt-2 text-sm text-muted-foreground">
                      <span>{filters.performance.minHorsepower || 400} HP</span>
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm mb-4 block">Maximum 0-60 mph</label>
                    <Slider
                      defaultValue={[6]}
                      min={2}
                      max={6}
                      step={0.1}
                      value={[filters.performance.maxAcceleration || 6]}
                      onValueChange={handleAccelerationChange}
                    />
                    <div className="flex justify-between mt-2 text-sm text-muted-foreground">
                      <span>{filters.performance.maxAcceleration || 6} seconds</span>
                    </div>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="interiorMaterials">
              <AccordionTrigger className="text-sm font-medium">Interior Materials</AccordionTrigger>
              <AccordionContent>
                <div className="space-y-2 pt-2">
                  {filterOptions.luxury.interiorMaterials.slice(0, 5).map(material => (
                    <div key={material} className="flex items-center space-x-2">
                      <Checkbox 
                        id={`material-${material}`}
                        checked={filters.luxury?.interiorMaterials?.includes(material) || false}
                        onCheckedChange={(checked) => handleMaterialChange(material, checked as boolean)}
                      />
                      <label 
                        htmlFor={`material-${material}`}
                        className="text-sm cursor-pointer"
                      >
                        {material}
                      </label>
                    </div>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="tags">
              <AccordionTrigger className="text-sm font-medium">Categories</AccordionTrigger>
              <AccordionContent>
                <div className="space-y-2 pt-2">
                  {filterOptions.tags.map(tag => (
                    <div key={tag} className="flex items-center space-x-2">
                      <Checkbox 
                        id={`tag-${tag}`}
                        checked={filters.tags?.includes(tag) || false}
                        onCheckedChange={(checked) => handleTagChange(tag, checked as boolean)}
                      />
                      <label 
                        htmlFor={`tag-${tag}`}
                        className="text-sm cursor-pointer capitalize"
                      >
                        {tag}
                      </label>
                    </div>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </>
  )
}