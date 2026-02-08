import { Hero } from "@/components/home/Hero";
import { Services } from "@/components/home/Services";
import { Team } from "@/components/home/Team";
import { Testimonials } from "@/components/home/Testimonials";
import { FAQ } from "@/components/home/FAQ";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Services />
        <Team />

        {/* Clinic Facilities Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold text-slate-900">Instalaciones de Primer Nivel</h2>
                <p className="text-muted-foreground text-lg">
                  Diseñamos nuestra clínica pensando en tu comodidad. Un ambiente relajante, moderno y equipado con la última tecnología para que tu visita sea una experiencia placentera.
                </p>
                <ul className="space-y-3">
                  {["Salas de espera confortables", "Tecnología de escaneo 3D", "Esterilización grado hospitalario", "Area de recuperación privada"].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-slate-700">
                      <div className="h-2 w-2 bg-primary rounded-full" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl overflow-hidden shadow-xl h-[400px]">
                <img
                  src="/artifacts/dental_clinic_interior_modern_1769823694659.png"
                  alt="Clínica Dental Moderna"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </section>

        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
