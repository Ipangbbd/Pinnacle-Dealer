import { getCarById, cars } from '@/lib/data'
import CarDetail from './car-detail'

export function generateStaticParams() {
  return cars.map((car) => ({
    id: car.id,
  }))
}

export default function CarDetailPage({ params }: { params: { id: string } }) {
  const car = getCarById(params.id)
  
  if (!car) {
    return null
  }
  
  return <CarDetail car={car} />
}