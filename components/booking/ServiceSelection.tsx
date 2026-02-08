"use client"

import { useBooking, Service } from '@/lib/booking-context';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sparkles, Smile, ShieldCheck, Zap, ArrowRight, Activity, Syringe, Crown, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const availableServices: Service[] = [
    { id: 'clean', title: 'Limpieza Dental', price: 40, duration: 30, description: 'Limpieza profunda con ultrasonido.', icon: Sparkles },
    { id: 'white', title: 'Blanqueamiento', price: 120, duration: 60, description: 'Tecnología LED zoom para dientes blancos.', icon: Zap },
    { id: 'ortho', title: 'Consulta Ortodoncia', price: 20, duration: 30, description: 'Evaluación para brackets o alineadores.', icon: Smile },
    { id: 'implant', title: 'Consulta Implante', price: 30, duration: 45, description: 'Evaluación y planificación de implante.', icon: ShieldCheck },
    { id: 'fill', title: 'Curación Simple', price: 50, duration: 45, description: 'Restauración con resina de alta estética.', icon: Activity },
    { id: 'root', title: 'Endodoncia', price: 180, duration: 90, description: 'Tratamiento de conducto (sin dolor).', icon: Syringe },
    { id: 'crown', title: 'Corona Dental', price: 300, duration: 60, description: 'Corona de porcelana o zirconio.', icon: Crown },
];

export function ServiceSelection() {
    const { state, setService, nextStep } = useBooking();

    const handleSelect = (s: Service) => {
        setService(s);
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center md:text-left">
                <h2 className="text-2xl font-bold text-slate-800">Selecciona el tratamiento</h2>
                <p className="text-muted-foreground">Elige el servicio que necesitas para hoy.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {availableServices.map((s) => {
                    const isSelected = state.service?.id === s.id;
                    const Icon = s.icon || Sparkles;

                    return (
                        <Card
                            key={s.id}
                            className={cn(
                                "cursor-pointer transition-all duration-200 hover:shadow-md border-2",
                                isSelected ? "border-primary bg-blue-50/50" : "border-transparent hover:border-slate-200"
                            )}
                            onClick={() => handleSelect(s)}
                        >
                            <CardContent className="p-6 flex flex-col gap-4">
                                <div className={cn(
                                    "w-12 h-12 rounded-xl flex items-center justify-center transition-colors",
                                    isSelected ? "bg-primary text-white" : "bg-slate-100 text-slate-600"
                                )}>
                                    <Icon size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg">{s.title}</h3>
                                    <p className="text-sm text-muted-foreground leading-snug mb-2">{s.description}</p>
                                    <div className="flex items-center justify-between font-medium">
                                        <span className="text-primary">${s.price}</span>
                                        <span className="text-xs bg-slate-100 px-2 py-1 rounded-full text-slate-600">{s.duration} min</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            <div className="flex justify-end pt-6 border-t">
                <Button
                    size="lg"
                    disabled={!state.service}
                    onClick={nextStep}
                    className="w-full md:w-auto px-8"
                >
                    Continuar <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
            </div>
        </div>
    );
}
