import Link from 'next/link'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { ArrowRight, Code, Network, Database, Users } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-primary via-primary/90 to-primary/80 text-primary-foreground overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 right-10 w-72 h-72 bg-secondary rounded-full blur-3xl"></div>
            <div className="absolute -bottom-10 left-10 w-96 h-96 bg-secondary/30 rounded-full blur-3xl"></div>
          </div>
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance-auto">
                SIJA
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-primary-foreground/90">
                Sistem Informatika Jaringan & Aplikasi
              </p>
              <p className="text-lg mb-12 max-w-2xl mx-auto text-primary-foreground/80">
                Energi Masa Depan Indonesia - Program studi 4 tahun yang mempersiapkan generasi muda berkarakter unggul, berkompeten di bidang teknologi informasi, dengan beasiswa penuh.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-lg font-semibold transition-all hover:scale-105"
              >
                Pelajari Lebih Lanjut
                <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </section>

        {/* Keunggulan Program */}
        <section className="py-16 md:py-24 bg-primary/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-foreground">
              Mengapa Memilih SMK TI BAZMA?
            </h2>
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
              Program unggulan dengan fasilitas lengkap dan komitmen penuh terhadap pengembangan karakter dan kompetensi siswa.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: Users,
                  title: 'Beasiswa Penuh',
                  description: 'Kesempatan belajar dengan dukungan 100% beasiswa untuk siswa berprestasi dari seluruh Indonesia',
                },
                {
                  icon: Code,
                  title: 'Kurikulum Terpadu',
                  description: 'Menggabungkan kurikulum nasional, industri, dan program asrama berbasis IT dan Tahfidz',
                },
                {
                  icon: Database,
                  title: 'Cloud Computing Terbaru',
                  description: 'Dilengkapi teknologi cloud computing terkini untuk mempersiapkan siswa menghadapi masa depan',
                },
                {
                  icon: Network,
                  title: 'Program 4 Tahun',
                  description: 'Fokus mendalam pada SIJA dengan 1 tahun khusus untuk Praktek Kerja Industri (Prakerin)',
                },
                {
                  icon: Users,
                  title: 'Boarding School Berkualitas',
                  description: 'Program asrama terintegrasi dengan Tahfidz minimal 5 Juz, agama, dan pengembangan kepemimpinan',
                },
                {
                  icon: Code,
                  title: 'Kerjasama Industri',
                  description: 'Bekerja sama dengan BUMN dan industri untuk Prakerin dan peningkatan kompetensi profesional',
                },
              ].map((item, idx) => {
                const Icon = item.icon
                return (
                  <div key={idx} className="bg-white border border-border p-6 rounded-xl hover:shadow-lg transition-shadow">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-bold text-lg mb-2 text-foreground">{item.title}</h3>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-16 md:py-24 bg-primary/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
              Nilai Inti Kami
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: 'Mudah Bergaul',
                  description: 'Membangun hubungan yang hangat dan saling menghargai',
                },
                {
                  title: 'Mandiri',
                  description: 'Mampu mengembangkan diri dan bertanggung jawab',
                },
                {
                  title: 'Profesional',
                  description: 'Bekerja sesuai kompetensi dan etika',
                },
                {
                  title: 'Gigih',
                  description: 'Semangat pantang menyerah',
                },
              ].map((value, idx) => (
                <div key={idx} className="bg-white border border-border p-6 rounded-xl hover:shadow-lg transition-shadow">
                  <h3 className="text-lg font-bold text-primary mb-3">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-primary/5">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Bersiaplah Menjadi Energi Masa Depan Indonesia</h2>
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
              Bergabunglah dengan program SIJA di SMK TI BAZMA dan jadilah bagian dari generasi profesional teknologi dengan akhlak mulia.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-lg font-semibold transition-all hover:scale-105"
            >
              Hubungi Kami Sekarang
              <ArrowRight size={20} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
