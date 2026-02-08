"use client"

import { useState } from 'react';
import { useBooking } from '@/lib/booking-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2, Calendar, Clock, User, ChevronLeft, Loader2, Home, MessageCircle } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import Link from 'next/link';

export function Confirmation() {
    const { state, prevStep } = useBooking();
    const [isProcessing, setIsProcessing] = useState(false);
    const [isConfirmed, setIsConfirmed] = useState(false);

    const handleConfirm = async () => {
        setIsProcessing(true);

        // Prepare payload
        const payload = {
            patientName: state.patientData?.name,
            patientPhone: state.patientData?.phone,
            patientEmail: state.patientData?.email,
            service: state.service?.title,
            doctor: state.doctor?.name,
            date: state.date ? format(state.date, 'yyyy-MM-dd') : null,
            time: state.time
        };

        try {
            // Send to our own Backend API
            const response = await fetch('/api/bookings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                // Success
                setIsConfirmed(true);
            } else {
                console.error("Failed to book");
            }
        } catch (error) {
            console.error("Booking error:", error);
        } finally {
            setIsProcessing(false);
        }
    };

    if (isConfirmed) {
        return (
            <div className="text-center py-12 space-y-6 animate-in zoom-in duration-500">
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto text-green-600 mb-6">
                    <CheckCircle2 size={48} />
                </div>
                <h2 className="text-3xl font-bold text-slate-800">¡Cita Confirmada!</h2>
                <p className="text-muted-foreground max-w-md mx-auto">
                    Hemos enviado un correo a <span className="font-medium text-slate-900">{state.patientData?.email}</span> con los detalles de tu cita.
                </p>

                <div className="pt-8 flex flex-col sm:flex-row justify-center gap-4">
                    <Button variant="outline" asChild>
                        <Link href="/">
                            <Home className="mr-2 h-4 w-4" /> Volver al Inicio
                        </Link>
                    </Button>
                    <Button asChild>
                        <Link href="/paciente/login">Ir al Portal de Paciente</Link>
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-3xl mx-auto">
            <div className="text-center md:text-left">
                <h2 className="text-2xl font-bold text-slate-800">Confirmar Cita</h2>
                <p className="text-muted-foreground">Revisa los detalles antes de finalizar.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                    <Card className="border-l-4 border-l-primary shadow-sm bg-slate-50/50">
                        <CardContent className="p-6 space-y-4">
                            <h3 className="font-semibold text-lg border-b pb-2">Detalles del Servicio</h3>

                            <div className="flex justify-between items-start">
                                <span className="text-muted-foreground">Tratamiento:</span>
                                <span className="font-medium text-right">{state.service?.title}</span>
                            </div>
                            <div className="flex justify-between items-start">
                                <span className="text-muted-foreground">Doctor:</span>
                                <span className="font-medium text-right">{state.doctor?.name}</span>
                            </div>
                            <div className="flex justify-between items-start">
                                <span className="text-muted-foreground">Precio estimado:</span>
                                <span className="font-medium text-right text-primary">${state.service?.price}</span>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-l-4 border-l-green-500 shadow-sm bg-slate-50/50">
                        <CardContent className="p-6 space-y-4">
                            <h3 className="font-semibold text-lg border-b pb-2">Fecha y Hora</h3>

                            <div className="flex items-center gap-3 text-slate-700">
                                <Calendar className="text-green-600" size={20} />
                                <span className="capitalize">
                                    {state.date ? format(state.date, "EEEE, d 'de' MMMM yyyy", { locale: es }) : "Fecha no seleccionada"}
                                </span>
                            </div>
                            <div className="flex items-center gap-3 text-slate-700">
                                <Clock className="text-green-600" size={20} />
                                <span>{state.time}</span>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <Card className="border-l-4 border-l-blue-400 shadow-sm h-fit">
                    <CardContent className="p-6 space-y-4">
                        <h3 className="font-semibold text-lg border-b pb-2">Datos del Paciente</h3>

                        <div className="space-y-3">
                            <div className="flex items-start gap-3">
                                <User className="text-blue-500 mt-0.5" size={18} />
                                <div>
                                    <p className="font-medium">{state.patientData?.name}</p>
                                    <p className="text-sm text-muted-foreground">{state.patientData?.email}</p>
                                    <p className="text-sm text-muted-foreground">{state.patientData?.phone}</p>
                                </div>
                            </div>

                            {state.patientData?.notes && (
                                <div className="mt-4 bg-yellow-50 p-3 rounded-md text-sm text-yellow-800 border border-yellow-100">
                                    <span className="font-bold block mb-1">Notas:</span>
                                    {state.patientData.notes}
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="flex justify-between pt-6 border-t">
                <Button variant="ghost" onClick={prevStep} disabled={isProcessing}>
                    <ChevronLeft className="mr-2 h-4 w-4" /> Volver
                </Button>
                <Button
                    size="lg"
                    onClick={handleConfirm}
                    disabled={isProcessing}
                    className="px-8 min-w-[150px]"
                >
                    {isProcessing ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Procesando...
                        </>
                    ) : "Confirmar Cita"}
                </Button>
            </div>
        </div>
    );
}
