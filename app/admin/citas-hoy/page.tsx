"use client"

import { Navbar } from '@/components/layout/Navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Search, Filter, MoreHorizontal, ArrowLeft, Clock, User, FileText, CheckCircle2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge'; // We might need to create this or use simple spans

const appointments = [
    { id: 1, time: "09:00 AM", patient: "Juan Pérez", service: "Limpieza Dental", doctor: "Dr. Ana García", status: "Confirmado", image: "https://i.pravatar.cc/150?u=1" },
    { id: 2, time: "10:00 AM", patient: "María Gomez", service: "Consulta Ortodoncia", doctor: "Dr. Ana García", status: "En Sala", image: "https://i.pravatar.cc/150?u=2" },
    { id: 3, time: "11:30 AM", patient: "Carlos Rodriguez", service: "Curación Simple", doctor: "Dr. Carlos Ruiz", status: "Pendiente", image: "https://i.pravatar.cc/150?u=3" },
    { id: 4, time: "02:00 PM", patient: "Laura Torres", service: "Blanqueamiento", doctor: "Dra. María Lopez", status: "Confirmado", image: "https://i.pravatar.cc/150?u=4" },
    { id: 5, time: "03:00 PM", patient: "Pedro Sanchez", service: "Consulta Implante", doctor: "Dr. Carlos Ruiz", status: "Confirmado", image: "https://i.pravatar.cc/150?u=5" },
    { id: 6, time: "04:00 PM", patient: "Ana Martinez", service: "Limpieza Dental", doctor: "Dra. María Lopez", status: "Cancelado", image: "https://i.pravatar.cc/150?u=6" },
    { id: 7, time: "05:00 PM", patient: "Luis Diaz", service: "Urgencia", doctor: "Dr. Carlos Ruiz", status: "Confirmado", image: "https://i.pravatar.cc/150?u=7" },
    { id: 8, time: "05:30 PM", patient: "Sofia Vargas", service: "Revisión", doctor: "Dr. Ana García", status: "Confirmado", image: "https://i.pravatar.cc/150?u=8" },
];

export default function TodaysAppointmentsPage() {
    return (
        <div className="min-h-screen flex flex-col bg-slate-50">
            <nav className="bg-white border-b h-16 px-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link href="/admin/dashboard">
                        <Button variant="ghost" size="icon">
                            <ArrowLeft className="h-5 w-5" />
                        </Button>
                    </Link>
                    <div className="font-bold text-xl flex items-center gap-2">
                        <span>📅</span> Citas de Hoy (8)
                    </div>
                </div>
                <div className="text-sm text-muted-foreground">Admin: Dr. Director</div>
            </nav>

            <main className="flex-1 container mx-auto px-4 py-8 max-w-5xl">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                    <div className="relative w-full sm:w-72">
                        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Buscar paciente..." className="pl-9" />
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline"><Filter className="mr-2 h-4 w-4" /> Filtrar</Button>
                        <Button>Nueva Cita</Button>
                    </div>
                </div>

                <div className="space-y-4">
                    {appointments.map((apt) => (
                        <Card key={apt.id} className="cursor-pointer hover:shadow-md transition-all">
                            <CardContent className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                                {/* Time & Status */}
                                <div className="flex items-center gap-4 min-w-[150px]">
                                    <div className="bg-blue-50 text-blue-700 px-3 py-2 rounded-lg font-bold text-center min-w-[80px]">
                                        {apt.time}
                                    </div>
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${apt.status === 'Confirmado' ? 'bg-green-50 text-green-700 border-green-200' :
                                            apt.status === 'En Sala' ? 'bg-purple-50 text-purple-700 border-purple-200' :
                                                apt.status === 'Cancelado' ? 'bg-red-50 text-red-700 border-red-200' :
                                                    'bg-yellow-50 text-yellow-700 border-yellow-200'
                                        }`}>
                                        {apt.status}
                                    </span>
                                </div>

                                {/* Patient Info */}
                                <div className="flex items-center gap-3 flex-1">
                                    <img src={apt.image} alt={apt.patient} className="w-10 h-10 rounded-full bg-slate-200" />
                                    <div>
                                        <h3 className="font-semibold text-slate-900">{apt.patient}</h3>
                                        <p className="text-sm text-muted-foreground flex items-center gap-1">
                                            <FileText className="h-3 w-3" /> {apt.service}
                                        </p>
                                    </div>
                                </div>

                                {/* Doctor */}
                                <div className="hidden md:flex items-center gap-2 text-sm text-slate-600 min-w-[180px]">
                                    <User className="h-4 w-4" /> {apt.doctor}
                                </div>

                                {/* Actions */}
                                <div className="flex items-center gap-2">
                                    <Button variant="ghost" size="sm">Detalles</Button>
                                    <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </main>
        </div>
    );
}
