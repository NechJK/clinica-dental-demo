import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
    {
        name: "Laura Martínez",
        role: "Ortodoncia",
        image: "/artifacts/patient_1.png",
        text: "Desde la primera visita me sentí en buenas manos. El tratamiento de ortodoncia invisible cambió mi vida y fue mucho más rápido de lo que esperaba.",
        stars: 5
    },
    {
        name: "David Sánchez",
        role: "Implantes",
        image: "/artifacts/patient_2.png",
        text: "Tenía pánico al dentista, pero aquí todo fue indoloro. Los implantes quedaron perfectos y puedo comer de todo nuevamente.",
        stars: 5
    },
    {
        name: "Sofía Rodríguez",
        role: "Odontopediatría",
        image: null, // Placeholder or generic
        text: "Excelente atención para mis hijos. La Dra. María es increíble, tiene mucha paciencia y hace que las visitas sean divertidas.",
        stars: 5
    }
];

export function Testimonials() {
    return (
        <section id="testimonios" className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900">Pacientes Felices</h2>
                    <p className="text-lg text-muted-foreground">
                        La satisfacción de nuestros pacientes es nuestra mejor carta de presentación.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, index) => (
                        <Card key={index} className="bg-slate-50 border-none shadow-sm">
                            <CardHeader className="flex flex-row items-center gap-4 pb-2">
                                <div className="w-12 h-12 rounded-full bg-slate-200 overflow-hidden flex-shrink-0">
                                    {t.image ? (
                                        <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="w-full h-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                                            {t.name.substring(0, 1)}
                                        </div>
                                    )}
                                </div>
                                <div>
                                    <h4 className="font-bold text-sm">{t.name}</h4>
                                    <p className="text-xs text-muted-foreground">{t.role}</p>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="flex text-yellow-500 mb-2">
                                    {[...Array(t.stars)].map((_, i) => (
                                        <Star key={i} size={16} fill="currentColor" />
                                    ))}
                                </div>
                                <p className="text-sm text-slate-600 italic">"{t.text}"</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
