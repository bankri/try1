import Link from 'next/link'
import { Phone, Mail, MapPin } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="font-bold text-lg mb-4">SIJA</h3>
            <p className="text-sm text-primary-foreground/90">
              Sistem Informasi Jaringan Aplikasi - Program studi terkemuka untuk profesional teknologi informasi.
            </p>
          </div>

          {/* Menu */}
          <div>
            <h4 className="font-semibold mb-4">Menu</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:opacity-80 transition-opacity">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:opacity-80 transition-opacity">
                  Tentang
                </Link>
              </li>
              <li>
                <Link href="/facilities" className="hover:opacity-80 transition-opacity">
                  Fasilitas
                </Link>
              </li>
            </ul>
          </div>

          {/* Kontak */}
          <div>
            <h4 className="font-semibold mb-4">Kontak</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <Phone size={16} />
                <span>0811-1144-339</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} />
                <span>sija@school.id</span>
              </div>
            </div>
          </div>

          {/* Lokasi */}
          <div>
            <h4 className="font-semibold mb-4">Lokasi</h4>
            <div className="flex items-start gap-2 text-sm">
              <MapPin size={16} className="mt-1 flex-shrink-0" />
              <div>
                <p>Jl. Raya Cicampak Cicadas</p>
                <p>Bogor, Jawa Barat 16620</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm text-primary-foreground/80">
          <p>© 2025 SIJA. Semua hak dilindungi.</p>
        </div>
      </div>
    </footer>
  )
}
