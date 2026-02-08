"use client"

import { useBooking } from '@/lib/booking-context';
import { Button } from '@/components/ui/button';
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useForm } from 'react-hook-form';

type FormData = {
    name: string;
    email: string;
    phone: string;
    reason: string;
    notes?: string;
};

export function PatientForm() {
    const { state, setPatientData, nextStep, prevStep } = useBooking();
    const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
        defaultValues: state.patientData || {}
    });

    const onSubmit = (data: FormData) => {
        setPatientData(data);
        nextStep();
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-2xl mx-auto">
            <div className="text-center md:text-left">
                <h2 className="text-2xl font-bold text-slate-800">Tus Datos</h2>
                <p className="text-muted-foreground">Completa la información para confirmar tu cita.</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">Nombre Completo</Label>
                        <Input
                            id="name"
                            placeholder="Ej: Juan Pérez"
                            {...register("name", { required: "El nombre es obligatorio" })}
                            className={errors.name ? "border-red-500" : ""}
                        />
                        {errors.name && <span className="text-xs text-red-500">{errors.name.message}</span>}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="phone">Teléfono / WhatsApp</Label>
                        <Input
                            id="phone"
                            placeholder="Ej: 0991234567"
                            {...register("phone", { required: "El teléfono es obligatorio" })}
                            className={errors.phone ? "border-red-500" : ""}
                        />
                        {errors.phone && <span className="text-xs text-red-500">{errors.phone.message}</span>}
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="email">Correo Electrónico</Label>
                    <Input
                        id="email"
                        type="email"
                        placeholder="juan@ejemplo.com"
                        {...register("email", { required: "El correo es obligatorio", pattern: { value: /^\S+@\S+$/i, message: "Email inválido" } })}
                        className={errors.email ? "border-red-500" : ""}
                    />
                    {errors.email && <span className="text-xs text-red-500">{errors.email.message}</span>}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="reason">Motivo de consulta (Opcional)</Label>
                    <Input id="reason" placeholder="Ej: Dolor de muela, revisión general..." {...register("reason")} />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="notes">Alergias o condiciones médicas (Opcional)</Label>
                    <Textarea id="notes" placeholder="Ej: Alérgico a penicilina..." {...register("notes")} />
                </div>

                <div className="flex justify-between pt-6 border-t mt-8">
                    <Button type="button" variant="ghost" onClick={prevStep}>
                        <ChevronLeft className="mr-2 h-4 w-4" /> Volver
                    </Button>
                    <Button type="submit" size="lg" className="px-8">
                        Continuar <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                </div>
            </form>
        </div>
    );
}
