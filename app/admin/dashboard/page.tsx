"use client"

import { Navbar } from '@/components/layout/Navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Users, Calendar, DollarSign, Activity, TrendingUp, ArrowUpRight } from 'lucide-react';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const data = [
    { name: 'Lun', citas: 12 },
    { name: 'Mar', citas: 18 },
    { name: 'Mie', citas: 15 },
    { name: 'Jue', citas: 22 },
    { name: 'Vie', citas: 20 },
    { name: 'Sab', citas: 10 },
];

export default function AdminDashboardPage() {
    return (
        <div className="min-h-screen flex flex-col bg-slate-50">
            <nav className="bg-white border-b h-16 px-4 flex items-center justify-between">
                <div className="font-bold text-xl flex items-center gap-2">
                    <span>🦷</span> Admin Panel
                </div>
                <div className="text-sm text-muted-foreground">Admin: Dr. Director</div>
            </nav>

            <main className="flex-1 container mx-auto px-4 py-8">
                <h1 className="text-3xl font-bold text-slate-900 mb-8">Dashboard General</h1>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    <Link href="/admin/citas-hoy" className="block transition-transform hover:scale-105">
                        <Card className="cursor-pointer border-l-4 border-l-primary h-full">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">
                                    Citas Hoy
                                </CardTitle>
                                <Calendar className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">8</div>
                                <p className="text-xs text-muted-foreground flex items-center mt-1">
                                    <TrendingUp className="h-3 w-3 mr-1 text-green-500" /> +2 vs ayer
                                </p>
                            </CardContent>
                        </Card>
                    </Link>
                    {[
                        { title: "Ingresos Mes", value: "$12,450", icon: DollarSign, change: "+15% vs mes ant." },
                        { title: "Pacientes Nuevos", value: "24", icon: Users, change: "+10% vs mes ant." },
                        { title: "Tasa Ocupación", value: "85%", icon: Activity, change: "+5% vs semana ant." }
                    ].map((stat, i) => (
                        <Card key={i}>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">
                                    {stat.title}
                                </CardTitle>
                                <stat.icon className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{stat.value}</div>
                                <p className="text-xs text-muted-foreground flex items-center mt-1">
                                    <TrendingUp className="h-3 w-3 mr-1 text-green-500" /> {stat.change}
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Chart */}
                    <Card className="col-span-1">
                        <CardHeader>
                            <CardTitle>Citas por Día (Semana Actual)</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="h-[300px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={data}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                        <XAxis
                                            dataKey="name"
                                            stroke="#888888"
                                            fontSize={12}
                                            tickLine={false}
                                            axisLine={false}
                                        />
                                        <YAxis
                                            stroke="#888888"
                                            fontSize={12}
                                            tickLine={false}
                                            axisLine={false}
                                            tickFormatter={(value) => `${value}`}
                                        />
                                        <Tooltip
                                            cursor={{ fill: 'transparent' }}
                                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                        />
                                        <Bar dataKey="citas" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Recent Activity */}
                    <Card className="col-span-1">
                        <CardHeader>
                            <CardTitle>Actividad Reciente</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {[
                                    { text: "Juan Pérez confirmó cita de Limpieza", time: "Hace 5 min" },
                                    { text: "Dra. Ana finalizó tratamiento de Ortodoncia", time: "Hace 25 min" },
                                    { text: "Nuevo paciente registrado: María Gomez", time: "Hace 1 hora" },
                                    { text: "Recordatorios de mañana enviados (15)", time: "Hace 2 horas" },
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center justify-between border-b last:border-0 pb-4 last:pb-0">
                                        <div className="flex items-center gap-3">
                                            <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                                            <p className="text-sm font-medium">{item.text}</p>
                                        </div>
                                        <span className="text-xs text-muted-foreground">{item.time}</span>
                                    </div>
                                ))}
                            </div>
                            <Button variant="outline" className="w-full mt-6">
                                Ver Toda la Actividad <ArrowUpRight className="ml-2 h-4 w-4" />
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </main>
        </div>
    );
}
