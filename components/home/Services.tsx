import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, Smile, ShieldCheck, Zap, ArrowRight } from "lucide-react";
import Link from "next/link";

const services = [
    {
        title: "Limpieza Dental Avanzada",
        description: "Eliminación profunda de sarro y placa con ultrasonido sin dolor.",
        price: "$40",
        icon: Sparkles,
        duration: "30 min"
    },
    {
        title: "Blanqueamiento LED",
        description: "Aclara hasta 8 tonos en una sola sesión con tecnología Zoom.",
        price: "$120",
        icon: Zap,
        duration: "1 hora"
    },
    {
        title: "Ortodoncia Invisible",
        description: "Alineadores transparentes para corregir tu sonrisa discretamente.",
        price: "Desde $800",
        icon: Smile,
        duration: "Consulta"
    },
    {
        title: "Implantes Dentales",
        description: "Recupera tu sonrisa con implantes de titanio de alta gama.",
        price: "Desde $1,200",
        icon: ShieldCheck,
        duration: "Consulta"
    }
];

export function Services() {
    return (
        <section id="servicios" className="py-20 md:py-32 container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
                <h2 className="text-3xl md:text-5xl font-bold text-slate-900">Nuestros Servicios</h2>
                <p className="text-lg text-muted-foreground">
                    Ofrecemos una gama completa de tratamientos dentales diseñados para mejorar tu salud y estética bucal.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {services.map((service, index) => (
                    <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-slate-100 bg-white">
                        <CardHeader>
                            <div className="w-12 h-12 rounded-xl bg-blue-50 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                                <service.icon size={24} />
                            </div>
                            <CardTitle className="text-xl">{service.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <CardDescription className="text-base mb-4">{service.description}</CardDescription>
                            <div className="flex items-center justify-between text-sm font-medium">
                                <span className="text-slate-900">{service.price}</span>
                                <span className="text-muted-foreground">{service.duration}</span>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button variant="ghost" className="w-full group-hover:text-primary justify-between" asChild>
                                <Link href="/agendar">
                                    Reservar <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </section>
    );
}
