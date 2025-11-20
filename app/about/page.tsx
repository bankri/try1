import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { CheckCircle2 } from 'lucide-react'

export default function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-grow">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          {/* Header */}
          <div className="mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Tentang SMK TI BAZMA
            </h1>
            <p className="text-lg text-muted-foreground">
              Sekolah Menengah Kejuruan Teknologi Informasi Bazma merupakan sekolah unggulan berasrama yang bebas biaya dengan program SIJA (Sistem Informatika, Jaringan & Aplikasi) 4 tahun terintegrasi dengan pembinaan karakter Islami.
            </p>
          </div>

          {/* Main Content */}
          <div className="space-y-12">
            {/* Profil Sekolah */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">Profil Sekolah</h2>
              <div className="bg-white border border-border p-8 rounded-xl">
                <p className="text-foreground text-lg leading-relaxed mb-4">
                  SMK TI BAZMA adalah tempat lahirnya generasi unggul yang cerdas dalam teknologi dan kuat dalam akhlak. Lebih dari sekadar sekolah, kami hadir sebagai rumah ilmu yang penuh keberkahan, membimbing siswa agar siap berkontribusi bagi umat dan bangsa.
                </p>
                <p className="text-foreground text-lg leading-relaxed">
                  Sekolah yang memiliki masa pendidikan 4 tahun ini terlahir dari badan filantropi kemanusiaan dengan full beasiswa untuk peserta didik dhuafa dengan pendanaan hasil zakat, infak, shadaqoh dan wakaf dari yayasan BAZMA.
                </p>
              </div>
            </section>

            {/* Visi */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">Visi</h2>
              <div className="bg-primary/5 border-l-4 border-primary p-6 rounded-r-lg">
                <p className="text-foreground text-lg leading-relaxed">
                  Menjadi sekolah yang melahirkan generasi berkarakter unggul, berkepribadian Islami, mandiri, berprestasi dan menebar manfaat.
                </p>
              </div>
            </section>

            {/* Misi */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">Misi</h2>
              <ul className="space-y-4">
                {[
                  'Menyelenggarakan Sekolah Menengah Kejuruan (SMK) yang berkualitas',
                  'Melahirkan lulusan yang berkarakter unggul siap kerja',
                  'Mewujudkan generasi SDM yang berdaya saing global',
                ].map((item, idx) => (
                  <li key={idx} className="flex gap-4 items-start">
                    <CheckCircle2 className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                    <span className="text-foreground text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Jurusan SIJA */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-primary mb-6">Jurusan SIJA</h2>
              <div className="bg-white border border-border p-8 rounded-xl mb-6">
                <p className="text-foreground text-lg leading-relaxed mb-4">
                  SIJA (Sistem Informatika, Jaringan & Aplikasi) adalah perpaduan antara Teknik Komputer & Jaringan (TKJ) dan Rekayasa Perangkat Lunak (RPL). 
                </p>
                <p className="text-foreground text-lg leading-relaxed">
                  Sekolah kami dilengkapi dengan teknologi terbaru dalam bidang cloud computing untuk mempersiapkan siswa menghadapi tantangan masa depan dalam dunia industri teknologi informasi.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    title: 'Keahlian Teknis',
                    skills: ['Sistem Jaringan Komputer', 'Administrasi Sistem', 'Pemrograman Web & Mobile', 'Cloud Computing', 'Database Management', 'Cybersecurity']
                  },
                  {
                    title: 'Soft Skills & Karakter',
                    skills: ['Komunikasi Profesional', 'Problem Solving', 'Kolaborasi Tim', 'Leadership', 'Project Management', 'Akhlak dan Kepribadian Islami']
                  }
                ].map((category, idx) => (
                  <div key={idx} className="bg-primary/5 border border-primary/20 p-8 rounded-xl">
                    <h3 className="text-xl font-bold text-primary mb-4">{category.title}</h3>
                    <div className="space-y-3">
                      {category.skills.map((skill, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <div className="w-2.5 h-2.5 bg-secondary rounded-full"></div>
                          <span className="text-foreground font-medium">{skill}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Program Asrama */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-primary mb-6">Program Asrama Berbasis Islami</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { name: 'Tahfidz', desc: 'Menghafal Al-Qur\'an secara bertahap dengan target terukur' },
                  { name: 'Tahsin', desc: 'Melatih bacaan sesuai kaidah tajwid' },
                  { name: 'Kitab', desc: 'Mendalami ilmu agama melalui tafsir, ibadah, dan akhlak' },
                  { name: 'Qori', desc: 'Membina siswa agar fasih melantunkan ayat suci Al-Qur\'an' },
                  { name: 'Hadroh', desc: 'Menyalurkan kecintaan pada Islam lewat seni rebana' },
                  { name: 'Muhadoroh', desc: 'Melatih keberanian dan kemampuan berbicara di depan umum' },
                ].map((program, idx) => (
                  <div key={idx} className="bg-gradient-to-br from-blue-50 to-blue-25 p-6 rounded-xl border border-primary/20">
                    <h4 className="font-bold text-primary text-lg mb-2">{program.name}</h4>
                    <p className="text-foreground text-sm">{program.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Prospek Karir */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-primary mb-6">Prospek Karir Lulusan</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { role: 'Network Administrator', desc: 'Mengelola infrastruktur jaringan perusahaan' },
                  { role: 'System Administrator', desc: 'Mengadministrasi sistem dan server perusahaan' },
                  { role: 'Web Developer', desc: 'Mengembangkan aplikasi web dan mobile terkini' },
                  { role: 'Database Administrator', desc: 'Mengelola dan mengoptimalkan database perusahaan' },
                  { role: 'IT Support Specialist', desc: 'Memberikan dukungan teknis kepada pengguna' },
                  { role: 'Cloud Solutions Architect', desc: 'Merancang solusi infrastruktur cloud yang scalable' },
                ].map((career, idx) => (
                  <div key={idx} className="bg-gradient-to-br from-primary/10 to-primary/5 p-6 rounded-xl border border-primary/20">
                    <h4 className="font-bold text-primary text-lg mb-2">{career.role}</h4>
                    <p className="text-foreground text-sm">{career.desc}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
