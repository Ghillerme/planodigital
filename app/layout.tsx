import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'PlanoDigital — Renders con IA para arquitectura', description: 'Guías, plantillas y recursos para visualizar arquitectura con IA.' };
export default function RootLayout({ children }: { children: React.ReactNode }) { return (<html lang='es'><body>{children}</body></html>); }
