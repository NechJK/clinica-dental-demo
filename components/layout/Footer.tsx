import Link from "next/link";
import { Facebook, Instagram, Twitter, MapPin, Mail, Phone } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-slate-50 border-t">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="space-y-4">
                        <h3 className="font-bold text-lg text-primary">Sonrisa Perfecta</h3>
                        <p className="text-sm text-muted-foreground">
                            Cuidando tu sonrisa con la mejor tecnología y profesionales expertos en Guayaquil.
                        </p>
                        <div className="flex gap-4">
                            <Link href="#" className="text-muted-foreground hover:text-primary">
                                <Facebook size={20} />
                            </Link>
                            <Link href="#" className="text-muted-foreground hover:text-primary">
                                <Instagram size={20} />
                            </Link>
                            <Link href="#" className="text-muted-foreground hover:text-primary">
                                <Twitter size={20} />
                            </Link>
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="font-semibold mb-4">Enlaces Rápidos</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/#servicios" className="hover:text-primary">Servicios</Link></li>
                            <li><Link href="/#equipo" className="hover:text-primary">Nuestro Equipo</Link></li>
                            <li><Link href="/agendar" className="hover:text-primary">Agendar Cita</Link></li>
                            <li><Link href="/paciente/login" className="hover:text-primary">Portal Pacientes</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-semibold mb-4">Contacto</h4>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                            <li className="flex gap-2">
                                <MapPin size={16} className="shrink-0" />
                                <span>Av. Francisco de Orellana, Guayaquil</span>
                            </li>
                            <li className="flex gap-2">
                                <Phone size={16} className="shrink-0" />
                                <span>+593 99 514 5252</span>
                            </li>
                            <li className="flex gap-2">
                                <Mail size={16} className="shrink-0" />
                                <span>contacto@sonrisaperfecta.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Hours */}
                    <div>
                        <h4 className="font-semibold mb-4">Horarios</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li className="flex justify-between">
                                <span>Lunes - Viernes</span>
                                <span>8:00 - 18:00</span>
                            </li>
                            <li className="flex justify-between">
                                <span>Sábado</span>
                                <span>9:00 - 13:00</span>
                            </li>
                            <li className="flex justify-between">
                                <span>Domingo</span>
                                <span>Cerrado</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
                    <p>© 2024 Clínica Dental Sonrisa Perfecta. Todos los derechos reservados.</p>
                </div>
            </div>
        </footer>
    );
}
