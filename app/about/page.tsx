import Image from 'next/image'

export default function AboutPage() {
  return (
    <div className="pt-24 pb-24">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-serif mb-4">About Pinnacle</h1>
          <p className="text-muted-foreground max-w-3xl">
            Dedicated to curating the world's most exceptional automotive masterpieces for discerning collectors and enthusiasts.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24 items-center">
          <div>
            <h2 className="text-3xl font-serif mb-6">Our Philosophy</h2>
            <p className="text-muted-foreground mb-4">
              At Pinnacle, we believe that extraordinary automobiles are more than mere transportation—they are moving works of art that represent the highest achievements in engineering, design, and craftsmanship.
            </p>
            <p className="text-muted-foreground mb-4">
              Founded in 2025, our mission is to connect discerning collectors and enthusiasts with vehicles that transcend the ordinary and redefine what's possible in automotive excellence.
            </p>
            <p className="text-muted-foreground">
              Each vehicle in our catalog has been meticulously selected not only for its performance capabilities or luxury appointments, but for its ability to evoke emotion and tell a story of heritage, innovation, and uncompromising standards.
            </p>
          </div>
          
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
            <Image
              src="https://images.pexels.com/photos/3593922/pexels-photo-3593922.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
              alt="Luxury automotive showroom"
              fill
              className="object-cover"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          <div className="bg-card p-8 rounded-lg">
            <h3 className="text-xl font-serif mb-4">Exceptional Curation</h3>
            <p className="text-muted-foreground">
              Our team of automotive experts travels the world to identify and showcase only the most extraordinary vehicles that represent the pinnacle of their respective categories.
            </p>
          </div>
          
          <div className="bg-card p-8 rounded-lg">
            <h3 className="text-xl font-serif mb-4">Bespoke Experience</h3>
            <p className="text-muted-foreground">
              We provide personalized consultation services to help our clients discover the perfect vehicle that aligns with their individual tastes, lifestyle requirements, and collecting philosophy.
            </p>
          </div>
          
          <div className="bg-card p-8 rounded-lg">
            <h3 className="text-xl font-serif mb-4">Heritage & Innovation</h3>
            <p className="text-muted-foreground">
              We celebrate both timeless automotive traditions and groundbreaking technological advancements, recognizing that true excellence can be found in both heritage and innovation.
            </p>
          </div>
        </div>
        
        <div className="mb-24">
          <h2 className="text-3xl font-serif mb-8 text-center">Our Expertise</h2>
          
          <div className="relative py-16">
            <div className="absolute top-0 bottom-0 left-1/2 w-px bg-border"></div>
            
            <div className="grid grid-cols-1 gap-12">
              <div className="relative">
                <div className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-primary"></div>
                <div className="ml-[calc(50%+2rem)] pl-4">
                  <h3 className="text-xl font-serif mb-2">Automotive Authentication</h3>
                  <p className="text-muted-foreground">
                    Our team includes former industry engineers and marque specialists who verify the authenticity and provenance of every vehicle in our collection.
                  </p>
                </div>
              </div>
              
              <div className="relative">
                <div className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-primary"></div>
                <div className="mr-[calc(50%+2rem)] pr-4 text-right">
                  <h3 className="text-xl font-serif mb-2">Concierge Services</h3>
                  <p className="text-muted-foreground">
                    From initial inquiry to delivery and beyond, our dedicated concierge team ensures a seamless experience tailored to each client's unique requirements.
                  </p>
                </div>
              </div>
              
              <div className="relative">
                <div className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-primary"></div>
                <div className="ml-[calc(50%+2rem)] pl-4">
                  <h3 className="text-xl font-serif mb-2">Global Network</h3>
                  <p className="text-muted-foreground">
                    Our worldwide connections with manufacturers, private collectors, and specialty workshops allow us to source even the most exclusive and rare automobiles.
                  </p>
                </div>
              </div>
              
              <div className="relative">
                <div className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-primary"></div>
                <div className="mr-[calc(50%+2rem)] pr-4 text-right">
                  <h3 className="text-xl font-serif mb-2">Bespoke Customization</h3>
                  <p className="text-muted-foreground">
                    We facilitate direct relationships with manufacturers' personalization programs to help clients create truly one-of-a-kind vehicles.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mb-24">
          <h2 className="text-3xl font-serif mb-8 text-center">Visit Our Showroom</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="relative aspect-video overflow-hidden rounded-lg">
              <Image
                src="https://images.pexels.com/photos/11738626/pexels-photo-11738626.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                alt="Pinnacle showroom"
                fill
                className="object-cover"
              />
            </div>
            
            <div className="p-6">
              <h3 className="text-xl font-serif mb-4">Monte Carlo Flagship</h3>
              <p className="text-muted-foreground mb-6">
                Our flagship location in Monte Carlo offers a curated selection of our most exceptional vehicles in an atmosphere of unparalleled luxury and discretion.
              </p>
              
              <div className="space-y-4 text-muted-foreground">
                <p>123 Luxury Lane</p>
                <p>Monte Carlo, Monaco</p>
                <p>By appointment only</p>
                <p>+377 99 99 99 99</p>
              </div>
            </div>
          </div>
        </div>
        
        <div>
          <h2 className="text-3xl font-serif mb-8 text-center">Contact Pinnacle</h2>
          
          <div className="max-w-xl mx-auto bg-card p-8 rounded-lg">
            <p className="text-center text-muted-foreground mb-8">
              For inquiries about our catalog, concierge services, or to schedule a private consultation, please contact our team.
            </p>
            
            <div className="space-y-4 text-center">
              <p className="text-muted-foreground">Email: contact@pinnacle.com</p>
              <p className="text-muted-foreground">Phone: +377 99 99 99 99</p>
              <p className="text-muted-foreground">(By appointment only)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}