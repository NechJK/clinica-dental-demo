import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";
import Link from "next/link";

const doctors = [
    {
        name: "Dr. Ana García",
        role: "Ortodoncia",
        image: "/artifacts/doctor_ana_orthodontist_1769826390118.png",
        bio: "Especialista en Invisalign y ortodoncia tradicional con 10 años de experiencia."
    },
    {
        name: "Dr. Carlos Ruiz",
        role: "Implantología",
        image: "/artifacts/doctor_carlos_implantologist_1769826405686.png",
        bio: "Cirujano maxilofacial experto en implantes complejos y regeneración ósea."
    },
    {
        name: "Dra. María Lopez",
        role: "Odontopediatría",
        image: "/artifacts/doctor_maria_pediatric_1769826418383.png",
        bio: "Dedicada a crear experiencias positivas para niños y adolescentes."
    }
];

export function Team() {
    return (
        <section id="equipo" className="py-20 bg-slate-50">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900">Nuestro Equipo</h2>
                    <p className="text-lg text-muted-foreground">
                        Conoce a los profesionales apasionados detrás de tu sonrisa perfecta.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {doctors.map((doctor, index) => (
                        <Card key={index} className="overflow-hidden border-none shadow-md hover:shadow-xl transition-shadow duration-300">
                            <div className="aspect-[4/5] relative overflow-hidden bg-slate-200">
                                <img
                                    src={doctor.image}
                                    alt={doctor.name}
                                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                                />
                            </div>
                            <CardHeader className="text-center pb-2">
                                <h3 className="text-xl font-bold">{doctor.name}</h3>
                                <p className="text-primary font-medium">{doctor.role}</p>
                            </CardHeader>
                            <CardContent className="text-center">
                                <p className="text-sm text-muted-foreground mb-6">
                                    {doctor.bio}
                                </p>
                                <Button variant="outline" className="w-full" asChild>
                                    <Link href="/agendar">
                                        <Calendar className="mr-2 h-4 w-4" /> Agendar Cita
                                    </Link>
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
