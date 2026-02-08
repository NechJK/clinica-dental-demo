"use client"

import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Service = {
    id: string;
    title: string;
    price: number;
    duration: number; // in minutes
    description?: string;
    icon?: any;
};

export type Doctor = {
    id: string;
    name: string;
    specialty: string;
    image: string;
};

type BookingState = {
    step: number;
    service: Service | null;
    doctor: Doctor | null;
    date: Date | null;
    time: string | null;
    patientData: any | null;
};

type BookingContextType = {
    state: BookingState;
    setService: (service: Service) => void;
    setDoctor: (doctor: Doctor) => void;
    setDateTime: (date: Date, time: string) => void;
    setPatientData: (data: any) => void;
    nextStep: () => void;
    prevStep: () => void;
    goToStep: (step: number) => void;
};

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export function BookingProvider({ children }: { children: ReactNode }) {
    const [state, setState] = useState<BookingState>({
        step: 1,
        service: null,
        doctor: null,
        date: null,
        time: null,
        patientData: null,
    });

    const setService = (service: Service) => setState(prev => ({ ...prev, service }));
    const setDoctor = (doctor: Doctor) => setState(prev => ({ ...prev, doctor }));
    const setDateTime = (date: Date, time: string) => setState(prev => ({ ...prev, date, time }));
    const setPatientData = (patientData: any) => setState(prev => ({ ...prev, patientData }));

    const nextStep = () => setState(prev => ({ ...prev, step: prev.step + 1 }));
    const prevStep = () => setState(prev => ({ ...prev, step: Math.max(1, prev.step - 1) }));
    const goToStep = (step: number) => setState(prev => ({ ...prev, step }));

    return (
        <BookingContext.Provider value={{ state, setService, setDoctor, setDateTime, setPatientData, nextStep, prevStep, goToStep }}>
            {children}
        </BookingContext.Provider>
    );
}

export function useBooking() {
    const context = useContext(BookingContext);
    if (!context) {
        throw new Error('useBooking must be used within a BookingProvider');
    }
    return context;
}
