import Link from 'next/link'
import { Instagram, Facebook, Twitter, Youtube } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-background border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-serif font-medium mb-4">PINNACLE</h3>
            <p className="text-muted-foreground text-sm">
              Curating the world's most prestigious automobiles since 2025.
            </p>
            <div className="flex space-x-4 mt-6">
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram size={20} />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook size={20} />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter size={20} />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Youtube size={20} />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-sm uppercase tracking-wider mb-4">Explore</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/catalog" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                  Catalog
                </Link>
              </li>
              <li>
                <Link href="/compare" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                  Compare
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm uppercase tracking-wider mb-4">Brands</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/catalog?brand=Bugatti" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                  Bugatti
                </Link>
              </li>
              <li>
                <Link href="/catalog?brand=Rolls-Royce" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                  Rolls-Royce
                </Link>
              </li>
              <li>
                <Link href="/catalog?brand=Ferrari" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                  Ferrari
                </Link>
              </li>
              <li>
                <Link href="/catalog?brand=Bentley" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                  Bentley
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm uppercase tracking-wider mb-4">Contact</h4>
            <address className="not-italic text-muted-foreground text-sm">
              <p>123 Luxury Lane</p>
              <p>Monte Carlo, Monaco</p>
              <p className="mt-2">contact@pinnacle.com</p>
              <p>+377 99 99 99 99</p>
            </address>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Pinnacle Luxury Automobiles. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors">
              Terms of Service
            </Link>
            <Link href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}