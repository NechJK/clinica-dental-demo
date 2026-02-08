import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

export function Hero() {
    return (
        <section className="relative px-4 py-20 md:py-32 overflow-hidden bg-slate-50">
            <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
                <div className="space-y-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-primary text-sm font-medium">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                        </span>
                        Aceptamos nuevos pacientes
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold leading-tight tracking-tight text-slate-900">
                        Tu mejor sonrisa comienza <span className="text-primary">aquí</span>
                    </h1>
                    <p className="text-lg text-muted-foreground md:pr-12">
                        Tecnología avanzada y atención experta para cuidar de tu salud dental sin dolor ni estrés. Agenda tu cita en menos de 2 minutos.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                        <Button size="lg" className="h-12 px-8 text-base shadow-lg shadow-blue-500/20" asChild>
                            <Link href="/agendar">Agendar Cita Ahora</Link>
                        </Button>
                        <Button size="lg" variant="outline" className="h-12 px-8 text-base bg-white" asChild>
                            <Link href="#servicios">Ver Servicios</Link>
                        </Button>
                    </div>

                    <div className="pt-8 flex flex-col sm:flex-row gap-6 text-sm text-slate-600">
                        <div className="flex items-center gap-2">
                            <CheckCircle2 className="text-primary h-5 w-5" />
                            <span>Primera consulta gratis</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <CheckCircle2 className="text-primary h-5 w-5" />
                            <span>Emergencias 24/7</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <CheckCircle2 className="text-primary h-5 w-5" />
                            <span>Tecnología Pain-Free</span>
                        </div>
                    </div>
                </div>

                <div className="relative h-[400px] md:h-[600px] rounded-2xl overflow-hidden shadow-2xl">
                    {/* Image will be inserted here */}
                    <div className="absolute inset-0 bg-blue-600/10 mix-blend-multiply transition-opacity hover:opacity-0 duration-500"></div>
                    <div
                        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
                        style={{
                            backgroundImage: "url('/artifacts/dental_hero_banner_v2_1769826431983.png')"
                        }}
                    ></div>
                </div>
            </div>

            {/* Background Decor */}
            <div className="absolute top-0 right-0 -z-10 w-1/3 h-full bg-blue-50/50 block skew-x-12 translate-x-32"></div>
            <div className="absolute bottom-0 left-0 -z-10 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-30 -translate-x-32 translate-y-32"></div>
        </section>
    );
}
