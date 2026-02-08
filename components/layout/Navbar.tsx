import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";

export function Navbar() {
    return (
        <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link href="/" className="font-bold text-xl text-primary flex items-center gap-2">
                    <span>🦷</span>
                    <span className="hidden sm:inline-block">Clinica Dental Sonrisa Perfecta</span>
                    <span className="sm:hidden">Sonrisa Perfecta</span>
                </Link>

                <div className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
                    <Link href="#servicios" className="hover:text-primary transition-colors">Servicios</Link>
                    <Link href="#equipo" className="hover:text-primary transition-colors">Equipo</Link>
                    <Link href="#testimonios" className="hover:text-primary transition-colors">Testimonios</Link>
                    <Link href="#faq" className="hover:text-primary transition-colors">Preguntas</Link>
                </div>

                <div className="flex items-center gap-4">
                    <a href="tel:+59399999999" className="hidden lg:flex items-center gap-2 text-sm font-medium hover:text-primary">
                        <Phone size={16} />
                        <span>(04) 555-5555</span>
                    </a>
                    <Button asChild>
                        <Link href="/agendar">Agendar Cita</Link>
                    </Button>
                </div>
            </div>
        </nav>
    );
}
