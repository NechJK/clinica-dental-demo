"use client"

import { useState, useEffect } from 'react';
import { useBooking } from '@/lib/booking-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { DayPicker } from 'react-day-picker';
import { format, addDays, isSameDay } from 'date-fns';
import { es } from 'date-fns/locale';
import { cn } from '@/lib/utils';
import "react-day-picker/dist/style.css";

// Simulated logic helper
const generateTimeSlots = (date: Date) => {
    const slots = [];
    const startHour = 8;
    const endHour = 18; // 6pm
    const isSaturday = date.getDay() === 6;
    const actualEndHour = isSaturday ? 13 : endHour;

    for (let hour = startHour; hour < actualEndHour; hour++) {
        // Logic: 
        // - 9am, 1pm usually busy (simulated)
        // - Random factor for others
        let isAvailable = Math.random() > 0.35; // 65% chance available

        // Fixed busy slots for realism
        if (hour === 13) isAvailable = false; // Lunch time

        slots.push({
            time: `${hour.toString().padStart(2, '0')}:00`,
            available: isAvailable
        });
    }
    return slots;
};

export function TimeSelection() {
    const { state, setDateTime, nextStep, prevStep } = useBooking();
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(state.date || new Date());
    const [availableSlots, setAvailableSlots] = useState<{ time: string, available: boolean }[]>([]);
    const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(state.time);

    // Update slots when date changes
    useEffect(() => {
        if (selectedDate) {
            setAvailableSlots(generateTimeSlots(selectedDate));
            setSelectedTimeSlot(null); // Reset time when date changes
        }
    }, [selectedDate]);

    const handleTimeSelect = (time: string) => {
        setSelectedTimeSlot(time);
    };

    const handleContinue = () => {
        if (selectedDate && selectedTimeSlot) {
            setDateTime(selectedDate, selectedTimeSlot);
            nextStep();
        }
    };

    // Disable sundays
    const disabledDays = [
        { dayOfWeek: [0] }, // Sunday
        { before: new Date() } // Past dates
    ];

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center md:text-left">
                <h2 className="text-2xl font-bold text-slate-800">Fecha y Hora</h2>
                <p className="text-muted-foreground">Disponibilidad en tiempo real para {state.doctor?.name || "tu cita"}.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[1fr_300px] gap-8">
                {/* Calendar Side */}
                <div className="flex justify-center md:justify-start bg-white rounded-xl shadow-sm border p-4">
                    <DayPicker
                        mode="single"
                        selected={selectedDate}
                        onSelect={setSelectedDate}
                        disabled={disabledDays}
                        locale={es}
                        showOutsideDays
                        className="p-3"
                        classNames={{
                            day_selected: "bg-primary text-white hover:bg-primary/90 focus:bg-primary",
                            day_today: "bg-slate-100 text-slate-900 font-bold"
                        }}
                    />
                </div>

                {/* Time Slots Side */}
                <div className="space-y-4">
                    <div className="text-sm font-medium text-slate-500 uppercase tracking-wide">
                        Horarios disponibles para el {selectedDate ? format(selectedDate, "d 'de' MMMM", { locale: es }) : "..."}
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        {availableSlots.length > 0 ? (
                            availableSlots.map((slot, idx) => (
                                <Button
                                    key={idx}
                                    variant={selectedTimeSlot === slot.time ? "default" : "outline"}
                                    disabled={!slot.available}
                                    onClick={() => handleTimeSelect(slot.time)}
                                    className={cn(
                                        "w-full justify-start pl-3 font-normal",
                                        selectedTimeSlot === slot.time ? "ring-2 ring-primary ring-offset-2" : "",
                                        !slot.available && "opacity-50 cursor-not-allowed bg-slate-50 text-slate-400 border-dashed"
                                    )}
                                >
                                    <Clock size={16} className="mr-2 shrink-0" />
                                    {slot.time}
                                    {!slot.available && <span className="ml-auto text-xs">Ocupado</span>}
                                </Button>
                            ))
                        ) : (
                            <p className="text-sm text-slate-400 col-span-2 text-center py-8">Selecciona una fecha ver horarios</p>
                        )}
                    </div>
                </div>
            </div>

            <div className="flex justify-between pt-6 border-t">
                <Button variant="ghost" onClick={prevStep}>
                    <ChevronLeft className="mr-2 h-4 w-4" /> Volver
                </Button>
                <Button
                    size="lg"
                    disabled={!selectedDate || !selectedTimeSlot}
                    onClick={handleContinue}
                    className="px-8"
                >
                    Continuar <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
            </div>
        </div>
    );
}
