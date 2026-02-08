"use client"

import { BookingProvider, useBooking } from '@/lib/booking-context';
import { Navbar } from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';
// Steps
import { ServiceSelection } from '@/components/booking/ServiceSelection';
import { DoctorSelection } from '@/components/booking/DoctorSelection';
import { TimeSelection } from '@/components/booking/TimeSelection';
import { PatientForm } from '@/components/booking/PatientForm';
import { Confirmation } from '@/components/booking/Confirmation';
import { Check, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

function BookingWizard() {
    const { state, goToStep } = useBooking();

    const steps = [
        { id: 1, title: 'Servicio' },
        { id: 2, title: 'Doctor' },
        { id: 3, title: 'Horario' },
        { id: 4, title: 'Datos' },
        { id: 5, title: 'Confirmar' },
    ];

    return (
        <div className="min-h-screen flex flex-col bg-slate-50">
            <Navbar />

            <main className="flex-1 container mx-auto px-4 py-8 max-w-5xl">
                {/* Progress Bar */}
                <div className="mb-8 overflow-x-auto">
                    <div className="flex items-center justify-between min-w-[320px] md:min-w-full relative">
                        {/* Connector Line */}
                        <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-200 -z-10 -translate-y-1/2 "></div>

                        {steps.map((s, i) => {
                            const isActive = state.step === s.id;
                            const isCompleted = state.step > s.id;

                            return (
                                <div key={s.id} className="flex flex-col items-center gap-2 bg-slate-50 px-2 cursor-pointer" onClick={() => isCompleted && goToStep(s.id)}>
                                    <div className={cn(
                                        "w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 border-2",
                                        isActive ? "bg-primary text-white border-primary scale-110 shadow-lg" :
                                            isCompleted ? "bg-green-500 text-white border-green-500" :
                                                "bg-white text-slate-400 border-slate-300"
                                    )}>
                                        {isCompleted ? <Check size={16} /> : s.id}
                                    </div>
                                    <span className={cn(
                                        "text-xs font-medium uppercase tracking-wider",
                                        isActive ? "text-primary" : isCompleted ? "text-green-600" : "text-slate-400"
                                    )}>{s.title}</span>
                                </div>
                            )
                        })}
                    </div>
                </div>

                {/* Content Area */}
                <div className="bg-white rounded-2xl shadow-sm border p-6 md:p-8 min-h-[400px]">
                    {state.step === 1 && <ServiceSelection />}
                    {state.step === 2 && <DoctorSelection />}
                    {state.step === 3 && <TimeSelection />}
                    {state.step === 4 && <PatientForm />}
                    {state.step === 5 && <Confirmation />}
                </div>
            </main>
        </div>
    );
}

export default function AgendarPage() {
    return (
        <BookingProvider>
            <BookingWizard />
        </BookingProvider>
    )
}
