"use client"

import { useBooking, Doctor } from '@/lib/booking-context';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronRight, ChevronLeft, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';

// Mock doctors data (can be moved to a shared data file)
const doctors: Doctor[] = [
    {
        id: 'ana',
        name: 'Dr. Ana García',
        specialty: 'Ortodoncia',
        image: '/artifacts/doctor_ana.png'
    },
    {
        id: 'carlos',
        name: 'Dr. Carlos Ruiz',
        specialty: 'Implantología',
        image: '/artifacts/doctor_carlos.png'
    },
    {
        id: 'maria',
        name: 'Dra. María Lopez',
        specialty: 'Odontopediatría',
        image: '/artifacts/doctor_maria.png'
    },
    {
        id: 'any',
        name: 'Cualquier Doctor Disponible',
        specialty: 'Asignación rápida',
        image: '' // No image or generic icon
    }
];

export function DoctorSelection() {
    const { state, setDoctor, nextStep, prevStep } = useBooking();

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center md:text-left">
                <h2 className="text-2xl font-bold text-slate-800">Elige a tu especialista</h2>
                <p className="text-muted-foreground">Selecciona con quién deseas atenderte.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {doctors.map((doc) => {
                    const isSelected = state.doctor?.id === doc.id;

                    return (
                        <Card
                            key={doc.id}
                            className={cn(
                                "cursor-pointer transition-all duration-200 hover:shadow-md border-2 relative overflow-hidden group",
                                isSelected ? "border-primary bg-blue-50/50" : "border-transparent hover:border-slate-200"
                            )}
                            onClick={() => setDoctor(doc)}
                        >
                            <CardContent className="p-4 flex flex-col items-center text-center gap-3">
                                <div className="w-24 h-24 rounded-full bg-slate-200 overflow-hidden mb-2 ring-4 ring-white shadow-sm group-hover:scale-105 transition-transform duration-300">
                                    {doc.image ? (
                                        <img src={doc.image} alt={doc.name} className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center bg-blue-100 text-blue-600">
                                            <Calendar size={32} />
                                        </div>
                                    )}
                                </div>
                                <div>
                                    <h3 className="font-bold text-base leading-tight">{doc.name}</h3>
                                    <p className="text-sm text-muted-foreground">{doc.specialty}</p>
                                </div>
                            </CardContent>

                            {isSelected && (
                                <div className="absolute top-2 right-2 w-3 h-3 bg-primary rounded-full ring-2 ring-white"></div>
                            )}
                        </Card>
                    );
                })}
            </div>

            <div className="flex justify-between pt-6 border-t">
                <Button variant="ghost" onClick={prevStep}>
                    <ChevronLeft className="mr-2 h-4 w-4" /> Volver
                </Button>
                <Button
                    size="lg"
                    disabled={!state.doctor}
                    onClick={nextStep}
                    className="px-8"
                >
                    Continuar <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
            </div>
        </div>
    );
}
