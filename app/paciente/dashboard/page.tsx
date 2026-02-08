"use client"

import { Navbar } from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, Clock, FileText, Download, User, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function PatientDashboardPage() {
    return (
        <div className="min-h-screen flex flex-col bg-slate-50">
            <Navbar />

            <main className="flex-1 container mx-auto px-4 py-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">Hola, Juan</h1>
                        <p className="text-muted-foreground">Bienvenido a tu panel de salud dental.</p>
                    </div>
                    <Button asChild>
                        <Link href="/agendar">Agendar Nueva Cita</Link>
                    </Button>
                </div>

                <Tabs defaultValue="appointments" className="space-y-6">
                    <TabsList className="grid w-full grid-cols-3 max-w-md">
                        <TabsTrigger value="appointments">Citas</TabsTrigger>
                        <TabsTrigger value="history">Historial</TabsTrigger>
                        <TabsTrigger value="documents">Documentos</TabsTrigger>
                    </TabsList>

                    <TabsContent value="appointments" className="space-y-4">
                        {/* Upcoming Appointment */}
                        <Card className="border-l-4 border-l-primary">
                            <CardHeader>
                                <CardTitle>Próxima Cita</CardTitle>
                                <CardDescription>No te olvides de llegar 10 minutos antes.</CardDescription>
                            </CardHeader>
                            <CardContent className="grid gap-4 md:grid-cols-3">
                                <div className="flex items-center gap-3">
                                    <Calendar className="text-primary h-5 w-5" />
                                    <div>
                                        <p className="font-medium">Viernes, 15 Enero 2026</p>
                                        <p className="text-sm text-muted-foreground">Fecha</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Clock className="text-primary h-5 w-5" />
                                    <div>
                                        <p className="font-medium">10:00 AM</p>
                                        <p className="text-sm text-muted-foreground">Hora</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <User className="text-primary h-5 w-5" />
                                    <div>
                                        <p className="font-medium">Dr. Ana García</p>
                                        <p className="text-sm text-muted-foreground">Ortodoncia</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <div className="bg-blue-50 p-4 rounded-lg flex items-start gap-3 text-sm text-blue-700">
                            <Clock className="h-5 w-5 shrink-0" />
                            <p>Recordatorio: Te enviaremos un mensaje de WhatsApp 24 horas antes de tu cita.</p>
                        </div>
                    </TabsContent>

                    <TabsContent value="history" className="space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>Historial de Tratamientos</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-6">
                                    {[
                                        { date: "10 Dic 2025", treatment: "Limpieza Dental", doctor: "Dr. Carlos Ruiz", status: "Completado" },
                                        { date: "15 Nov 2025", treatment: "Consulta General", doctor: "Dra. María Lopez", status: "Completado" },
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center justify-between border-b last:border-0 pb-4 last:pb-0">
                                            <div>
                                                <p className="font-semibold">{item.treatment}</p>
                                                <p className="text-sm text-muted-foreground">{item.date} • {item.doctor}</p>
                                            </div>
                                            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">
                                                {item.status}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="documents" className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {[
                                { name: "Radiografía Panorámica.pdf", date: "10 Dic 2025", size: "2.4 MB" },
                                { name: "Plan de Tratamiento Ortodoncia.pdf", date: "15 Nov 2025", size: "1.1 MB" },
                                { name: "Factura #001-234.pdf", date: "10 Dic 2025", size: "150 KB" }
                            ].map((doc, i) => (
                                <Card key={i} className="cursor-pointer hover:shadow-md transition-shadow">
                                    <CardContent className="p-4 flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <FileText className="h-8 w-8 text-slate-400" />
                                            <div>
                                                <p className="font-medium text-sm">{doc.name}</p>
                                                <p className="text-xs text-muted-foreground">{doc.date} • {doc.size}</p>
                                            </div>
                                        </div>
                                        <Button variant="ghost" size="icon">
                                            <Download className="h-4 w-4" />
                                        </Button>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </TabsContent>
                </Tabs>
            </main>
        </div>
    );
}
