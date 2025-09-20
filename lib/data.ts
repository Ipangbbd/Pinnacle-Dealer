import { Car } from "./types";

export const cars: Car[] = [
  {
    id: "phantom",
    brand: "Rolls-Royce",
    model: "Phantom",
    year: 2023,
    price: 460000,
    images: {
      main: "https://statik.tempo.co/data/2025/01/17/id_1370105/1370105_720.jpg",
      gallery: [
        "https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        "https://images.pexels.com/photos/3729464/pexels-photo-3729464.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        "https://images.pexels.com/photos/12206275/pexels-photo-12206275.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      ],
    },
    performance: {
      horsepower: 563,
      torque: 664,
      acceleration: 5.1,
      topSpeed: 155,
    },
    luxury: {
      interiorMaterials: [
        "Bespoke Leather",
        "Open Pore Wood",
        "Lamb's Wool Carpets",
        "Hand-Stitched Details",
      ],
      comfortFeatures: [
        "Starlight Headliner",
        "Champagne Cooler",
        "Massage Seats",
        "Rear Theater Configuration",
      ],
      technology: [
        "Satellite Aided Transmission",
        "Night Vision",
        "8K Infotainment",
        "Bespoke Audio System",
      ],
    },
    specifications: {
      engine: "6.75L Twin-Turbocharged V12",
      transmission: "8-Speed Automatic",
      drivetrain: "Rear-Wheel Drive",
      fuelType: "Premium Unleaded",
      fuelEconomy: "12 city / 18 highway",
    },
    colors: {
      exterior: [
        { name: "Diamond Black", hexCode: "#080808", premium: false },
        { name: "Arctic White", hexCode: "#f8f8f8", premium: false },
        { name: "Jubilee Silver", hexCode: "#C0C0C0", premium: true },
        { name: "Burnout Grey", hexCode: "#6A6864", premium: true },
      ],
      interior: [
        { name: "Black", hexCode: "#1a1a1a", material: "Full-Grain Leather" },
        {
          name: "Seashell",
          hexCode: "#f0ebe5",
          material: "Full-Grain Leather",
        },
        {
          name: "Navy Blue",
          hexCode: "#1c2841",
          material: "Full-Grain Leather",
        },
      ],
    },
    exclusivity: {
      limitedEdition: false,
      specialFeatures: [
        "Bespoke Commissioning",
        "Hand-Built in Goodwood, England",
        "Personal Concierge Service",
      ],
    },
    awards: ["World Luxury Car 2023", "Best Ultra-Luxury Sedan"],
    description: {
      short:
        "The pinnacle of automotive luxury, representing the ultimate in handcrafted excellence and serene comfort.",
      full: "The Rolls-Royce Phantom stands as the pinnacle of automotive luxury, offering an unrivaled experience of serenity and presence. Each Phantom is meticulously handcrafted at the Home of Rolls-Royce in Goodwood, England, where skilled artisans invest over 450 hours into creating each masterpiece. The Phantom's Architecture of Luxury, an all-aluminum spaceframe, delivers extraordinary rigidity while minimizing weight, resulting in the signature 'Magic Carpet Ride' that isolates passengers from the world outside. Inside, the finest materials envelop occupants in a sanctuary of luxury, with options for personalization limited only by imagination.",
      heritage:
        "Since 1925, the Phantom has been the flagship of the Rolls-Royce family, representing the pinnacle of luxury motoring through eight generations. Each iteration has carried forward the tradition of excellence while incorporating the most advanced technologies of its era. The current Phantom VIII continues this legacy as the most technologically advanced Rolls-Royce ever created.",
    },
    tags: ["luxury", "sedan", "v12", "handcrafted", "bespoke"],
  },
  {
    id: "continental-gt",
    brand: "Bentley",
    model: "Continental GT Speed",
    year: 2023,
    price: 274900,
    images: {
      main: "https://cdn.prod.website-files.com/5b4a3b3971d099f78f362505/6655acbd2317ef3db58b71f7_One-of-one%20GT%20Speed%20-%202.webp",
      gallery: [
        "https://images.pexels.com/photos/21694/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        "https://images.pexels.com/photos/12206302/pexels-photo-12206302.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        "https://images.pexels.com/photos/2127033/pexels-photo-2127033.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      ],
    },
    performance: {
      horsepower: 650,
      torque: 664,
      acceleration: 3.5,
      topSpeed: 208,
    },
    luxury: {
      interiorMaterials: [
        "Mulliner Leather",
        "Piano Black Veneer",
        "Diamond Knurling",
        "Chrome Detailing",
      ],
      comfortFeatures: [
        "Active Air Suspension",
        "Rotating Display",
        "Diamond Quilted Seats",
        "Naim Audio System",
      ],
      technology: [
        "Active All-Wheel Drive",
        "Electronic Differential",
        "Bentley Dynamic Ride",
        "Head-Up Display",
      ],
    },
    specifications: {
      engine: "6.0L Twin-Turbocharged W12",
      transmission: "8-Speed Dual-Clutch",
      drivetrain: "All-Wheel Drive",
      fuelType: "Premium Unleaded",
      fuelEconomy: "12 city / 20 highway",
    },
    colors: {
      exterior: [
        { name: "Beluga", hexCode: "#000000", premium: false },
        { name: "Glacier White", hexCode: "#FFFFFF", premium: false },
        { name: "British Racing Green", hexCode: "#004225", premium: true },
        { name: "Orange Flame", hexCode: "#E25822", premium: true },
      ],
      interior: [
        { name: "Beluga", hexCode: "#1a1a1a", material: "Mulliner Leather" },
        { name: "Porpoise", hexCode: "#4B4952", material: "Mulliner Leather" },
        {
          name: "Cricket Ball",
          hexCode: "#990012",
          material: "Mulliner Leather",
        },
      ],
    },
    exclusivity: {
      limitedEdition: false,
      specialFeatures: [
        "Mulliner Personalization",
        "Hand-Built in Crewe, England",
        "Bentley Network Membership",
      ],
    },
    awards: ["Performance Luxury Car of the Year", "Best Grand Tourer"],
    description: {
      short:
        "The definitive grand tourer, combining extraordinary performance with handcrafted luxury and cutting-edge technology.",
      full: "The Continental GT Speed represents the pinnacle of Bentley's grand touring heritage, combining extraordinary performance with handcrafted luxury. This third-generation Continental GT features a meticulously crafted interior where cutting-edge technology is seamlessly integrated with the finest natural materials. The heart of the Continental GT Speed is its formidable W12 engine, delivering breathtaking acceleration and a top speed that establishes it as one of the world's fastest luxury coupes. Advanced chassis technologies including electronic all-wheel steering and torque vectoring ensure that the Continental GT Speed delivers an engaging driving experience that complements its grand touring capabilities.",
      heritage:
        "Since 2003, the Continental GT has defined the modern luxury grand tourer segment, blending performance and luxury in a distinctly British package. The Continental nameplate draws inspiration from Bentley's illustrious racing heritage at Le Mans in the 1920s, particularly the R-Type Continental of the 1950s, which was the fastest four-seat car of its era.",
    },
    tags: ["luxury", "coupe", "w12", "handcrafted", "performance"],
  },
  {
    id: "urus",
    brand: "Lamborghini",
    model: "Urus Performante",
    year: 2023,
    price: 260676,
    images: {
      main: "https://www.europeanprestige.co.uk/blobs/stock/505/images/513e49da-3f80-4ceb-856f-6e788a8b7c41/hi4a4228.jpg?width=2000&height=1333",
      gallery: [
        "https://images.pexels.com/photos/14504922/pexels-photo-14504922.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        "https://images.pexels.com/photos/12558387/pexels-photo-12558387.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        "https://images.pexels.com/photos/14504925/pexels-photo-14504925.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      ],
    },
    performance: {
      horsepower: 657,
      torque: 627,
      acceleration: 3.3,
      topSpeed: 190,
    },
    luxury: {
      interiorMaterials: [
        "Alcantara",
        "Carbon Fiber",
        "Hexagon Stitching",
        "Aluminum Accents",
      ],
      comfortFeatures: [
        "Sport Seats",
        "Ambient Lighting",
        "Heated Steering Wheel",
        "Panoramic Sunroof",
      ],
      technology: [
        "ANIMA Drive Modes",
        "Active Anti-roll Bars",
        "Carbon Ceramic Brakes",
        "Bang & Olufsen 3D Sound",
      ],
    },
    specifications: {
      engine: "4.0L Twin-Turbocharged V8",
      transmission: "8-Speed Automatic",
      drivetrain: "All-Wheel Drive",
      fuelType: "Premium Unleaded",
      fuelEconomy: "12 city / 17 highway",
    },
    colors: {
      exterior: [
        { name: "Nero Noctis", hexCode: "#0a0a0a", premium: false },
        { name: "Bianco Monocerus", hexCode: "#FFFFFF", premium: false },
        { name: "Giallo Auge", hexCode: "#F9D835", premium: true },
        { name: "Verde Mantis", hexCode: "#72B847", premium: true },
      ],
      interior: [
        { name: "Nero Ade", hexCode: "#1a1a1a", material: "Alcantara/Leather" },
        { name: "Rosso", hexCode: "#CC0000", material: "Alcantara/Leather" },
        {
          name: "Verde Faunus",
          hexCode: "#3B5323",
          material: "Alcantara/Leather",
        },
      ],
    },
    exclusivity: {
      limitedEdition: false,
      specialFeatures: [
        "Ad Personam Program",
        "Track-Focused SUV Design",
        "Lamborghini Owners Club",
      ],
    },
    awards: ["Performance SUV of the Year", "Most Exciting Luxury SUV"],
    description: {
      short:
        "The world's first Super Sport Utility Vehicle, combining supercar DNA with versatile luxury.",
      full: "The Lamborghini Urus Performante redefines the SUV segment with its uncompromising performance and distinctive Lamborghini DNA. Lower, wider and lighter than the standard Urus, the Performante variant delivers enhanced performance through extensive use of carbon fiber components, aerodynamic improvements, and a recalibrated powertrain. The interior combines luxury with motorsport inspiration, featuring hexagonal design elements, Alcantara upholstery, and aluminum trim. The Urus Performante represents Lamborghini's commitment to creating vehicles that excel in any environment, from urban streets to track days to off-road adventures.",
      heritage:
        "The Urus revives Lamborghini's tradition of forward-looking SUVs, drawing inspiration from the LM002 of the 1980s while incorporating the design language and performance philosophy of Lamborghini's supercar lineup. The Performante designation connects this model to Lamborghini's track-focused variants, bringing that same uncompromising approach to the SUV segment.",
    },
    tags: ["luxury", "suv", "v8", "performance", "italian"],
  },
  {
    id: "taycan",
    brand: "Porsche",
    model: "Taycan Turbo S",
    year: 2023,
    price: 187400,
    images: {
      main: "https://avatars.mds.yandex.net/get-autoru-vos/1588575/af119d6a47b0154293206c98469048ea/1200x900",
      gallery: [
        "https://images.pexels.com/photos/12206307/pexels-photo-12206307.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        "https://images.pexels.com/photos/5288701/pexels-photo-5288701.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        "https://images.pexels.com/photos/10898741/pexels-photo-10898741.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      ],
    },
    performance: {
      horsepower: 750,
      torque: 774,
      acceleration: 2.6,
      topSpeed: 161,
    },
    luxury: {
      interiorMaterials: [
        "Leather-Free Race-Tex",
        "Recycled Carbon Fiber",
        "Sustainable Microfiber",
        "Glass Touchpoints",
      ],
      comfortFeatures: [
        "18-Way Adaptive Sport Seats",
        "Four-Zone Climate Control",
        "Ambient Lighting",
        "Glass Panoramic Roof",
      ],
      technology: [
        "800V Architecture",
        "Curved Digital Displays",
        "Augmented Reality HUD",
        "Porsche Electric Sport Sound",
      ],
    },
    specifications: {
      engine: "Dual Permanent Magnet Synchronous Motors",
      transmission: "2-Speed Rear Transmission",
      drivetrain: "All-Wheel Drive",
      fuelType: "Electric",
      fuelEconomy: "201 miles range (EPA)",
    },
    colors: {
      exterior: [
        { name: "Black", hexCode: "#000000", premium: false },
        { name: "White", hexCode: "#FFFFFF", premium: false },
        { name: "Gentian Blue", hexCode: "#0033A0", premium: true },
        { name: "Carmine Red", hexCode: "#960018", premium: true },
      ],
      interior: [
        { name: "Black", hexCode: "#1a1a1a", material: "Race-Tex" },
        { name: "Slate Grey", hexCode: "#708090", material: "Race-Tex" },
        { name: "Blackberry", hexCode: "#4F1E41", material: "Leather" },
      ],
    },
    exclusivity: {
      limitedEdition: false,
      specialFeatures: [
        "Porsche Exclusive Manufaktur",
        "Performance Battery Plus",
        "Porsche Experience Center Access",
      ],
    },
    awards: ["World Performance Car", "EV of the Year"],
    description: {
      short:
        "The first all-electric Porsche sports car, delivering exceptional performance with zero emissions.",
      full: "The Porsche Taycan Turbo S represents the pinnacle of electric performance, combining Porsche's sports car heritage with cutting-edge electric technology. With launch control engaged, the Taycan Turbo S delivers breathtaking acceleration that rivals the most powerful supercars, while maintaining the precise handling characteristics expected of a Porsche. The 800-volt architecture enables both impressive performance and ultra-fast charging capabilities. Inside, the Taycan features a fully digital curved display and sustainable material options, blending luxury with environmental consciousness. The optional Electric Sport Sound provides an acoustic experience that complements the Taycan's performance character.",
      heritage:
        "The Taycan marks Porsche's bold entry into the electric vehicle market, carrying forward the performance legacy established by iconic models like the 911. The name 'Taycan' is derived from two terms of Turkic origin, roughly translated as 'soul of a spirited young horse,' referencing both the Porsche crest and the vehicle's electric powertrain.",
    },
    tags: ["luxury", "electric", "performance", "sedan", "german"],
  },
  {
    id: "sf90",
    brand: "Ferrari",
    model: "SF90 Stradale",
    year: 2023,
    price: 507300,
    images: {
      main: "https://s.yimg.com/ny/api/res/1.2/be2zjjAJ7Ss6PTzQ7axaLg--/YXBwaWQ9aGlnaGxhbmRlcjt3PTEyNDI7aD02OTk-/https://media.zenfs.com/en/robb_report_967/c980cbe49cc4ffd4ea23883761c29ceb",
      gallery: [
        "https://images.pexels.com/photos/6894427/pexels-photo-6894427.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      ],
    },
    performance: {
      horsepower: 986,
      torque: 590,
      acceleration: 2.5,
      topSpeed: 211,
    },
    luxury: {
      interiorMaterials: [
        "Fine Italian Leather",
        "Carbon Fiber",
        "Aluminum",
        "Alcantara",
      ],
      comfortFeatures: [
        "Racing Seats",
        "Driver-Focused Cockpit",
        "16-inch Curved HD Screen",
        "Ferrari Key",
      ],
      technology: [
        "eManettino",
        "Head-Up Display",
        "Ferrari Dynamic Enhancer",
        "All-Wheel Drive System",
      ],
    },
    specifications: {
      engine: "4.0L Twin-Turbocharged V8 + 3 Electric Motors",
      transmission: "8-Speed Dual-Clutch",
      drivetrain: "All-Wheel Drive",
      fuelType: "Premium Unleaded / Electric",
      fuelEconomy: "16 combined / 8 miles electric range",
    },
    colors: {
      exterior: [
        { name: "Rosso Corsa", hexCode: "#CC0000", premium: false },
        { name: "Nero", hexCode: "#1a1a1a", premium: false },
        { name: "Giallo Modena", hexCode: "#FFF200", premium: true },
        { name: "Blu Elettrico", hexCode: "#0066CC", premium: true },
      ],
      interior: [
        { name: "Nero", hexCode: "#1a1a1a", material: "Leather" },
        { name: "Rosso Ferrari", hexCode: "#FF2800", material: "Leather" },
        { name: "Cuoio", hexCode: "#7C3A00", material: "Leather" },
      ],
    },
    exclusivity: {
      limitedEdition: false,
      specialFeatures: [
        "Tailor Made Program",
        "Ferrari Genuine Maintenance",
        "Ferrari Corso Pilota",
      ],
    },
    awards: ["Hypercar of the Year", "Most Innovative Supercar"],
    description: {
      short:
        "Ferrari's first series-production plug-in hybrid, delivering unprecedented performance and innovation.",
      full: "The Ferrari SF90 Stradale represents the most advanced technological achievement in Ferrari's history, combining a twin-turbocharged V8 with three electric motors to deliver nearly 1,000 horsepower. Named to commemorate the 90th anniversary of Scuderia Ferrari, the SF90 Stradale transfers Formula 1 technology directly to a road car, featuring sophisticated aerodynamics that generate unprecedented downforce. The driver-focused cockpit includes a fully digital interface with a 16-inch curved HD screen and head-up display. With its ability to operate in full electric mode for urban driving or unleash the full hybrid powertrain for track performance, the SF90 Stradale demonstrates Ferrari's vision for the future of high-performance vehicles.",
      heritage:
        "The SF90 Stradale draws on Ferrari's rich racing heritage, particularly its success in Formula 1. The name itself references Scuderia Ferrari's 90th anniversary, while the hybrid powertrain technology is derived directly from Ferrari's racing program. As Ferrari's first series-production plug-in hybrid, the SF90 Stradale represents a pivotal moment in the evolution of the brand's road cars.",
    },
    tags: ["luxury", "hybrid", "supercar", "v8", "italian"],
  },
  {
    id: "chiron",
    brand: "Bugatti",
    model: "Chiron Super Sport",
    year: 2023,
    price: 3825000,
    images: {
      main: "https://imageio.forbes.com/specials-images/imageserve/664a504dd0d07e34f9e2b11a/2023-Bugatti-Chiron-Super-Sport-Front-Silver/960x0.jpg?height=440&width=711&fit=bounds",
      gallery: [
        "https://images.pexels.com/photos/10757788/pexels-photo-10757788.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        "https://images.pexels.com/photos/13257941/pexels-photo-13257941.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        "https://images.pexels.com/photos/9661337/pexels-photo-9661337.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      ],
    },
    performance: {
      horsepower: 1578,
      torque: 1180,
      acceleration: 2.4,
      topSpeed: 273,
    },
    luxury: {
      interiorMaterials: [
        "Exclusive Leather",
        "Polished Aluminum",
        "Carbon Fiber",
        "Sapphire Glass",
      ],
      comfortFeatures: [
        "Bespoke Seats",
        "Climate Control",
        "Custom Sound System",
        "Illuminated C-line",
      ],
      technology: [
        "Telemetry System",
        "High-Performance Braking",
        "Adaptive Chassis",
        "Drive Mode Selector",
      ],
    },
    specifications: {
      engine: "8.0L Quad-Turbocharged W16",
      transmission: "7-Speed Dual-Clutch",
      drivetrain: "All-Wheel Drive",
      fuelType: "Premium Unleaded",
      fuelEconomy: "8 city / 13 highway",
    },
    colors: {
      exterior: [
        { name: "Black", hexCode: "#000000", premium: false },
        { name: "French Racing Blue", hexCode: "#0066FF", premium: true },
        { name: "Atlantic Blue", hexCode: "#0033A0", premium: true },
        { name: "Speed Yellow", hexCode: "#FFD700", premium: true },
      ],
      interior: [
        { name: "Black", hexCode: "#1a1a1a", material: "Exclusive Leather" },
        { name: "Cognac", hexCode: "#834333", material: "Exclusive Leather" },
        { name: "Red", hexCode: "#CC0000", material: "Exclusive Leather" },
      ],
    },
    exclusivity: {
      limitedEdition: true,
      totalProduction: 60,
      specialFeatures: [
        "Sur Mesure Customization",
        "Handcrafted in Molsheim, France",
        "Owner Concierge Program",
      ],
    },
    awards: ["Hypercar of the Decade", "Engineering Excellence Award"],
    description: {
      short:
        "The ultimate grand touring hypercar, blending extraordinary performance with unparalleled luxury.",
      full: "The Bugatti Chiron Super Sport represents the pinnacle of automotive engineering and luxury, continuing Bugatti's legacy of creating vehicles that defy expectations. The longtail silhouette of the Super Sport is designed for high-speed stability, allowing the W16 engine to deliver its full potential. Each Chiron is handcrafted in Bugatti's atelier in Molsheim, France, with customers invited to participate in the specification process, selecting from countless combinations of materials, colors, and finishes to create a truly unique vehicle. The interior combines traditional craftsmanship with cutting-edge technology, featuring hand-stitched leather, polished aluminum, and seamlessly integrated digital displays.",
      heritage:
        "The Chiron continues Bugatti's tradition of creating vehicles that redefine what's possible in automotive design and engineering. Named after racing driver Louis Chiron, the model follows in the footsteps of the legendary Veyron while pushing boundaries even further. The Super Sport designation connects this model to Bugatti's history of creating enhanced versions of its already extraordinary vehicles, dating back to the Type 55 Super Sport of the 1930s.",
    },
    tags: ["luxury", "hypercar", "w16", "limited", "handcrafted"],
  },
  {
    id: "911gt3rs",
    brand: "Porsche",
    model: "911 GT3 RS",
    year: 2024,
    price: 241300,
    images: {
      main: "https://autocolumb.pl/upload/iblock/29f/n7qaypiszv3dp9pr2t3ajbantf0whw2i.jpg",
      gallery: [
        "https://images.pexels.com/photos/17696611/pexels-photo-17696611.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        "https://images.pexels.com/photos/17696610/pexels-photo-17696610.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      ],
    },
    performance: {
      horsepower: 518,
      torque: 342,
      acceleration: 3.0,
      topSpeed: 184,
    },
    luxury: {
      interiorMaterials: ["Race-Tex", "Carbon Fiber", "Leather"],
      comfortFeatures: [
        "Full Bucket Seats",
        "Porsche Communication Management (PCM)",
        "Clubsport Package (optional)",
      ],
      technology: [
        "Porsche Track Precision App",
        "Adjustable Suspension",
        "Rear-Axle Steering",
      ],
    },
    specifications: {
      engine: "4.0L Naturally Aspirated Flat-Six",
      transmission: "7-Speed PDK (Porsche Doppelkupplung)",
      drivetrain: "Rear-Wheel Drive",
      fuelType: "Premium Unleaded",
      fuelEconomy: "15 combined",
    },
    colors: {
      exterior: [
        { name: "Arctic Grey", hexCode: "#808688", premium: false },
        { name: "Python Green", hexCode: "#00FF00", premium: true },
        { name: "GT Silver Metallic", hexCode: "#B6B6B4", premium: false },
        { name: "Shark Blue", hexCode: "#007BA7", premium: true },
      ],
      interior: [
        { name: "Black Race-Tex", hexCode: "#1a1a1a", material: "Race-Tex" },
        {
          name: "GT Silver Stitching",
          hexCode: "#B6B6B4",
          material: "Stitching",
        },
      ],
    },
    exclusivity: {
      limitedEdition: false,
      specialFeatures: [
        "Weissach Package (optional)",
        "Magnesium Wheels",
        "Carbon Fiber Body Panels",
      ],
    },
    awards: ["Track Car of the Year", "Best Driver's Car"],
    description: {
      short:
        "The Porsche 911 GT3 RS is a track-focused machine designed for ultimate performance.",
      full: "The Porsche 911 GT3 RS is the pinnacle of the 911 lineup for track enthusiasts. Its naturally aspirated flat-six engine delivers exhilarating power, while the advanced aerodynamics, including the swan-neck rear wing and front diffuser, generate substantial downforce. The lightweight construction, utilizing carbon fiber extensively, and the highly adjustable suspension system contribute to its exceptional handling. Inside, the focus is on the driver, with supportive full bucket seats and essential controls within easy reach. The GT3 RS is a street-legal race car, offering an unparalleled driving experience on and off the track.",
      heritage:
        "The GT3 RS lineage began with the 996 generation, building on Porsche's long history of creating race-bred road cars. Each iteration has pushed the boundaries of performance and track capability, drawing directly from Porsche's extensive motorsport success. The 911 GT3 RS continues this legacy, embodying the spirit of Porsche's 'Race to Road' philosophy.",
    },
    tags: ["luxury", "track", "sports car", "flat-six", "german"],
  },
  {
    id: "huracansto",
    brand: "Lamborghini",
    model: "Huracán STO",
    year: 2023,
    price: 334695,
    images: {
      main: "https://blog.dupontregistry.com/wp-content/uploads/2022/04/huracan-sto-1.jpg",
      gallery: [
        "https://images.pexels.com/photos/15729780/pexels-photo-15729780.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        "https://images.pexels.com/photos/15729781/pexels-photo-15729781.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      ],
    },
    performance: {
      horsepower: 631,
      torque: 417,
      acceleration: 3.0,
      topSpeed: 193,
    },
    luxury: {
      interiorMaterials: ["Carbon Skin", "Alcantara", "Carbon Fiber"],
      comfortFeatures: [
        "Sports Seats with Carbon Fiber",
        "HMI (Human Machine Interface) with 8.4-inch Touchscreen",
        "Lightweight Door Panels",
      ],
      technology: [
        "LDVI (Lamborghini Dinamica Veicolo Integrata)",
        "CCM-R Brakes",
        "Dedicated STO Driving Modes",
      ],
    },
    specifications: {
      engine: "5.2L Naturally Aspirated V10",
      transmission: "7-Speed Dual-Clutch",
      drivetrain: "Rear-Wheel Drive",
      fuelType: "Premium Unleaded",
      fuelEconomy: "13 combined",
    },
    colors: {
      exterior: [
        { name: "Verde Citrea", hexCode: "#A0E600", premium: true },
        { name: "Arancio Dac", hexCode: "#FF4500", premium: false },
        { name: "Blu Laufey", hexCode: "#003366", premium: true },
        { name: "Grigio Titans", hexCode: "#404040", premium: false },
      ],
      interior: [
        { name: "Nero Cosmus", hexCode: "#1a1a1a", material: "Alcantara" },
        { name: "Rosso Alala", hexCode: "#FF0000", material: "Alcantara" },
      ],
    },
    exclusivity: {
      limitedEdition: true,
      specialFeatures: [
        "Cofango (Single Front Hood and Fender Piece)",
        "Shark Fin",
        "Air Ducts on Rear Hood",
      ],
    },
    awards: ["Supercar of the Year", "Best Design Award"],
    description: {
      short:
        "The Lamborghini Huracán STO is a road-homologated super sports car inspired by Lamborghini race cars.",
      full: "The Lamborghini Huracán STO (Super Trofeo Omologata) is a limited-edition, road-legal track car directly inspired by Lamborghini's Huracán Super Trofeo EVO and GT3 EVO race cars. It features extreme aerodynamics, including the innovative 'Cofango' – a single piece combining the front hood and fenders – and a prominent shark fin that enhances aerodynamic efficiency. The naturally aspirated V10 engine delivers thrilling power, and the lightweight construction, along with sophisticated vehicle dynamics, makes it an incredibly agile and engaging driving machine. The interior is stripped down for weight savings, featuring copious amounts of Carbon Skin and Alcantara, emphasizing its racing pedigree.",
      heritage:
        "The Huracán STO carries the legacy of Lamborghini's Squadra Corse motorsport division. It takes direct inspiration and technology from the Huracán Super Trofeo and GT3 racing programs, bringing race-proven performance to the road. This car is a testament to Lamborghini's commitment to pushing the boundaries of performance and design, reflecting decades of racing success.",
    },
    tags: ["luxury", "supercar", "v10", "italian", "track-focused"],
  },
  {
    id: "amgone",
    brand: "Mercedes-AMG",
    model: "ONE",
    year: 2023,
    price: 2720000,
    images: {
      main: "https://images.squarespace-cdn.com/content/v1/5caed8960cf57d49530e8c60/1727357482138-5D5V6AGH3AEFIILUG520/02.jpg",
      gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/e/e9/Mercedes-AMG_ONE_on_display_at_the_2022_Goodwood_Festival_of_Speed_%281%29.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/4/4b/Mercedes-AMG_ONE_on_display_at_the_2022_Goodwood_Festival_of_Speed_%282%29.jpg",
      ],
    },
    performance: {
      horsepower: 1049,
      torque: 875, // Estimated combined torque
      acceleration: 2.9,
      topSpeed: 219,
    },
    luxury: {
      interiorMaterials: [
        "Carbon Fiber",
        "Dinamica Microfiber",
        "Nappa Leather",
      ],
      comfortFeatures: [
        "Minimalist F1-inspired Cockpit",
        "Fixed Racing Seats",
        "Adjustable Steering Wheel and Pedals",
      ],
      technology: [
        "F1 Hybrid Powertrain",
        "Drag Reduction System (DRS)",
        "Suspension Push-rod System",
      ],
    },
    specifications: {
      engine: "1.6L V6 Hybrid Turbo (from F1 car) + 4 Electric Motors",
      transmission: "7-Speed Automated Manual",
      drivetrain: "All-Wheel Drive",
      fuelType: "Premium Unleaded / Electric",
      fuelEconomy: "N/A (focus on performance)",
    },
    colors: {
      exterior: [
        { name: "Silver Arrow", hexCode: "#C0C0C0", premium: false },
        {
          name: "AMG Petronas Green Accent",
          hexCode: "#00A99A",
          premium: true,
        },
        { name: "Black", hexCode: "#000000", premium: false },
      ],
      interior: [
        {
          name: "Black Dinamica",
          hexCode: "#1a1a1a",
          material: "Dinamica Microfiber",
        },
        {
          name: "AMG Yellow Stitching",
          hexCode: "#FFD700",
          material: "Stitching",
        },
      ],
    },
    exclusivity: {
      limitedEdition: true,
      specialFeatures: [
        "F1-derived powertrain",
        "Limited production (275 units)",
        "Active Aerodynamics",
      ],
    },
    awards: ["Most Anticipated Hypercar", "Engineering Marvel Award"],
    description: {
      short:
        "The Mercedes-AMG ONE is a hypercar bringing Formula 1 hybrid technology to the road.",
      full: "The Mercedes-AMG ONE is an extraordinary hypercar that directly transplants a Formula 1 hybrid powertrain onto public roads. It features a 1.6-liter V6 turbocharged engine, supported by four electric motors, delivering over 1,000 horsepower. This highly complex system is a direct descendant of the championship-winning Mercedes-AMG Petronas F1 car, offering incredible performance and efficiency. The design is heavily influenced by aerodynamics, incorporating active elements like the rear wing and louvers. The interior is a stripped-down, driver-focused cockpit, echoing the minimalist approach of an F1 car, providing an uncompromised driving experience.",
      heritage:
        "The AMG ONE is the ultimate expression of Mercedes-AMG's motorsport expertise, directly leveraging the hybrid technology and engineering prowess from their dominant Formula 1 program. It's a testament to the brand's commitment to pushing technological boundaries and bringing race-proven innovations to the most exclusive road cars. This car represents a direct link between the racetrack and the road.",
    },
    tags: ["luxury", "hypercar", "hybrid", "f1", "german"],
  },
  {
    id: "mclaren750s",
    brand: "McLaren",
    model: "750S",
    year: 2024,
    price: 331700,
    images: {
      main: "https://www.drivencarguide.co.nz/media/wvggp1mn/mclaren-005.jpg?width=1028&quality=85&v=1da8ff77fc71ae0",
      gallery: [
        "https://images.pexels.com/photos/19634224/pexels-photo-19634224.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        "https://images.pexels.com/photos/19634225/pexels-photo-19634225.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      ],
    },
    performance: {
      horsepower: 740,
      torque: 590,
      acceleration: 2.8,
      topSpeed: 206,
    },
    luxury: {
      interiorMaterials: ["Alcantara", "Nappa Leather", "Carbon Fiber"],
      comfortFeatures: [
        "Lightweight Carbon Fibre Monocoque",
        "Retractable Hard Top (Spider)",
        "Apple CarPlay",
      ],
      technology: [
        "Proactive Chassis Control III (PCC III)",
        "McLaren Track Telemetry (MTT)",
        "Active Rear Wing",
      ],
    },
    specifications: {
      engine: "4.0L Twin-Turbocharged V8",
      transmission: "7-Speed Seamless Shift Gearbox (SSG)",
      drivetrain: "Rear-Wheel Drive",
      fuelType: "Premium Unleaded",
      fuelEconomy: "18 combined",
    },
    colors: {
      exterior: [
        { name: "Volcano Orange", hexCode: "#FF4500", premium: false },
        { name: "Onyx Black", hexCode: "#2A2A2A", premium: false },
        { name: "Mantis Green", hexCode: "#74B816", premium: true },
        { name: "Supernova Silver", hexCode: "#A0A0A0", premium: true },
      ],
      interior: [
        {
          name: "Carbon Black Alcantara",
          hexCode: "#36454F",
          material: "Alcantara",
        },
        {
          name: "Scoria Grey Nappa Leather",
          hexCode: "#5C5C5C",
          material: "Nappa Leather",
        },
      ],
    },
    exclusivity: {
      limitedEdition: false,
      specialFeatures: [
        "Electro-Hydraulic Steering",
        "Carbon Fibre Monocage II",
        "Active Aerodynamics",
      ],
    },
    awards: ["Best Supercar Overall", "Driver's Choice Award"],
    description: {
      short:
        "The McLaren 750S is a lightweight, driver-focused supercar offering immense performance and engagement.",
      full: "The McLaren 750S is the latest evolution of McLaren's highly acclaimed Super Series, positioned as the successor to the 720S. It is engineered for pure driving exhilaration, boasting a more powerful twin-turbocharged V8 engine, reduced weight, and enhanced aerodynamics. The carbon fibre monocoque chassis provides exceptional rigidity and lightness, contributing to its razor-sharp handling. Innovations like the Proactive Chassis Control III (PCC III) and active rear wing further refine its dynamic capabilities. The interior blends advanced technology with driver-centric ergonomics, offering a luxurious yet performance-oriented environment. Available as a Coupe and Spider, the 750S delivers a truly immersive supercar experience.",
      heritage:
        "The McLaren 750S builds upon a lineage of groundbreaking supercars that began with the legendary McLaren F1. It embodies McLaren's core philosophy of lightweight engineering, aerodynamic excellence, and unparalleled driving dynamics, all stemming from decades of success in Formula 1 and other top-tier motorsport categories. The 750S continues the tradition of pushing the boundaries of what a road-legal supercar can achieve.",
    },
    tags: ["luxury", "supercar", "v8", "british", "lightweight"],
  },
];

export const getCarById = (id: string): Car | undefined => {
  return cars.find((car) => car.id === id);
};

export const getFeaturedCar = (): Car => {
  return cars[5]; // Bugatti Chiron Super Sport
};

export const getFilterOptions = () => {
  const brands = Array.from(new Set(cars.map((car) => car.brand)));
  const priceRange: [number, number] = [
    Math.min(...cars.map((car) => car.price)),
    Math.max(...cars.map((car) => car.price)),
  ];
  const years = Array.from(new Set(cars.map((car) => car.year))).sort();

  const interiorMaterials = new Set<string>();
  const technology = new Set<string>();
  cars.forEach((car) => {
    car.luxury.interiorMaterials.forEach((material) =>
      interiorMaterials.add(material)
    );
    car.luxury.technology.forEach((tech) => technology.add(tech));
  });

  const tags = new Set<string>();
  cars.forEach((car) => {
    car.tags.forEach((tag) => tags.add(tag));
  });

  return {
    brands,
    priceRange,
    years,
    luxury: {
      interiorMaterials: Array.from(interiorMaterials),
      technology: Array.from(technology),
    },
    tags: Array.from(tags),
  };
};

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
};
