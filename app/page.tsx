
"use client";
import React from "react";
import { motion } from "framer-motion";
import { Menu, X, ArrowRight, BookOpen, Download, Mail, Newspaper, Cpu, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PlanoDigitalSite() {
  const [open, setOpen] = React.useState(false);
  const [route, setRoute] = React.useState<string>("home");
  React.useEffect(() => {
    const getHash = () => window.location.hash.replace('#', '') || 'home';
    setRoute(getHash());
    const onHash = () => setRoute(getHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const nav = [
    { id: 'home', label: 'Inicio' },
    { id: 'blog', label: 'Blog' },
    { id: 'recursos', label: 'Recursos' },
    { id: 'contacto', label: 'Contacto' },
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <header className="sticky top-0 z-50 border-b border-neutral-900 bg-neutral-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <a href="#home" className="text-sm font-semibold tracking-wide">
            <span className="rounded bg-cyan-500/20 px-2 py-1 text-cyan-300">Plano</span>
            <span className="ml-1 text-neutral-200">Digital</span>
          </a>
          <nav className="hidden gap-6 md:flex">
            {nav.map(n => (<a key={n.id} href={`#${n.id}`} className="text-sm text-neutral-300 hover:text-white">{n.label}</a>))}
          </nav>
          <Button variant="secondary" className="hidden md:inline-flex" asChild><a href="#recursos">Descargar recursos</a></Button>
          <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Abrir menú">{open ? <X/> : <Menu/>}</button>
        </div>
        {open && (
          <div className="border-t border-neutral-900 md:hidden">
            {nav.map(n => (<a key={n.id} href={`#${n.id}`} className="block px-4 py-3 text-neutral-300 hover:bg-neutral-900" onClick={() => setOpen(false)}>{n.label}</a>))}
          </div>
        )}
      </header>

      {route === 'home' && <Home/>}
      {route === 'blog' && <Blog/>}
      {route === 'recursos' && <Recursos/>}
      {route === 'contacto' && <Contacto/>}

      <footer className="border-t border-neutral-900">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-10 md:flex-row">
          <p className="text-xs text-neutral-500">© {new Date().getFullYear()} PlanoDigital. Todos los derechos reservados.</p>
          <div className="flex items-center gap-4 text-neutral-400 text-xs">
            <a href="#">Política de privacidad</a>
            <a href="#">Términos</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Home() {
  const [email, setEmail] = React.useState("");
  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch("https://formspree.io/f/mqakzgrg", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      });
      alert("¡Gracias por suscribirte a PlanoDigital!");
      setEmail("");
    } catch {
      alert("Ocurrió un error, inténtalo más tarde.");
    }
  };
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 md:grid-cols-2 md:items-center">
        <div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-4xl font-semibold leading-tight md:text-5xl">
            Renders con IA para arquitectura — claros, rápidos y bellos
          </motion.h1>
          <p className="mt-5 max-w-prose text-neutral-300">
            Guías, plantillas y flujos de trabajo para visualizar ideas con IA sin perder intención arquitectónica.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild><a href="#recursos">Empezar con recursos <ArrowRight className="ml-2 h-4 w-4"/></a></Button>
            <Button variant="outline" asChild><a href="#blog">Leer el blog</a></Button>
          </div>
          <form onSubmit={handleSubscribe} className="mt-10 flex max-w-md gap-2">
            <input className="flex-1 rounded-lg border border-neutral-800 bg-neutral-900 px-4 py-3 text-sm outline-none focus:border-cyan-600" placeholder="Tu email para nuevas guías" value={email} onChange={(e)=>setEmail(e.target.value)} required/>
            <Button type="submit">Suscribirme</Button>
          </form>
          <p className="mt-2 text-xs text-neutral-500">Sin spam. Solo contenido útil + descargas.</p>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.1 }} className="relative">
          <div className="aspect-[4/3] w-full rounded-2xl bg-gradient-to-br from-neutral-800 via-neutral-900 to-black p-1 shadow-2xl">
            <div className="flex h-full w-full items-center justify-center rounded-2xl border border-neutral-800 bg-neutral-950/40">
              <div className="grid gap-6 p-6 text-center md:grid-cols-3">
                <Feature icon={<Cpu className="h-6 w-6"/>} title="Workflows IA"/>
                <Feature icon={<Layers className="h-6 w-6"/>} title="Plantillas"/>
                <Feature icon={<BookOpen className="h-6 w-6"/>} title="Guías"/>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Blog() {
  const posts = [
    { slug: "capas-render-ia", title: "Las 7 capas de un render con IA que sí vende tu idea", excerpt: "De la intención espacial al material: cómo estructurar prompts y refinar para verosimilitud.", tags: ["IA","Arquitectura","Técnica"], content: "Contenido de ejemplo. Aquí irá la guía paso a paso con capturas y prompts." },
    { slug: "comparativa-herramientas", title: "Comparativa: flujos con Midjourney, Sora y Photoshop Generativo", excerpt: "Ventajas, límites y combinaciones para arquitectura.", tags: ["Herramientas","Guías"], content: "Análisis de ejemplo. Incluiremos tablas y archivos descargables." }
  ];
  return (
    <section className="border-t border-neutral-900">
      <div className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-2xl font-semibold">Blog</h2>
        <p className="mt-2 max-w-prose text-neutral-300">Tutoriales, casos de estudio y comparativas de herramientas. Pensado para SEO y lectura clara.</p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {posts.map(p => (
            <Card key={p.slug} className="">
              <CardHeader><CardTitle className="text-base">{p.title}</CardTitle></CardHeader>
              <CardContent>
                <p className="text-sm text-neutral-300">{p.excerpt}</p>
                <div className="mt-4 flex items-center justify-between text-xs text-neutral-400">
                  <span>{p.tags.join(" · ")}</span>
                  <a href={`#post-${p.slug}`} className="inline-flex items-center gap-1 hover:text-white">Leer <ArrowRight className="h-3.5 w-3.5"/></a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        {posts.map(p => (
          <article id={`post-${p.slug}`} key={p.slug} className="prose prose-invert mx-auto mt-16 max-w-3xl">
            <h3 className="mb-2 text-xl">{p.title}</h3>
            <p className="text-neutral-300">{p.content}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Recursos() {
  const resources = [
    { title: "Plantilla de prompts (v1)", desc: "Estructura editable para resultados consistentes en proyectos.", tags: [".txt","Guía"] },
    { title: "Checklist de verosimilitud", desc: "Lista para revisar materiales, luz y escala antes de publicar.", tags: ["PDF","Check"] },
    { title: "Preset de postpro", desc: "Ajustes iniciales de contraste/claridad listos para aplicar.", tags: [".cube","Color"] },
  ];
  return (
    <section className="border-t border-neutral-900 bg-neutral-950/60">
      <div className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-2xl font-semibold">Recursos descargables</h2>
        <p className="mt-2 max-w-prose text-neutral-300">Plantillas y archivos para acelerar tu flujo de trabajo.</p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {resources.map(r => (
            <Card key={r.title}>
              <CardHeader><CardTitle className="text-base">{r.title}</CardTitle></CardHeader>
              <CardContent>
                <p className="text-sm text-neutral-300">{r.desc}</p>
                <div className="mt-4 flex items-center justify-between text-xs text-neutral-400">
                  <span>{r.tags.join(" · ")}</span>
                  <a className="inline-flex items-center gap-1 hover:text-white" href="#">Descargar <Download className="h-3.5 w-3.5"/></a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-10 rounded-2xl border border-neutral-800 bg-neutral-900/40 p-6">
          <h3 className="text-lg font-medium">¿Quieres todos los recursos nuevos por email?</h3>
          <p className="mt-1 text-sm text-neutral-300">Suscríbete y te envío las actualizaciones y archivos.</p>
          <Newsletter />
        </div>
      </div>
    </section>
  );
}

function Newsletter() {
  const [email, setEmail] = React.useState("");
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch("https://formspree.io/f/mqakzgrg", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      });
      alert("¡Gracias! Te escribiré con novedades.");
      setEmail("");
    } catch {
      alert("Hubo un error al suscribirte.");
    }
  };
  return (
    <form onSubmit={submit} className="mt-4 flex max-w-md gap-2">
      <input className="flex-1 rounded-lg border border-neutral-800 bg-neutral-900 px-4 py-3 text-sm outline-none focus:border-cyan-600" placeholder="Tu email" value={email} onChange={(e)=>setEmail(e.target.value)} required/>
      <Button type="submit"><Newspaper className="mr-2 h-4 w-4"/>Unirme</Button>
    </form>
  );
}

function Contacto() {
  return (
    <section className="border-t border-neutral-900">
      <div className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-2xl font-semibold">Contacto</h2>
        <p className="mt-2 max-w-prose text-neutral-300">¿Colaboramos? Escríbeme qué te gustaría lograr con IA en tu flujo de visualización.</p>
        <form action="https://formspree.io/f/mqakzgrg" method="POST" className="mt-6 grid gap-4 md:grid-cols-2">
          <input className="rounded-lg border border-neutral-800 bg-neutral-900 px-4 py-3 text-sm outline-none focus:border-cyan-600" name="name" placeholder="Nombre" required/>
          <input className="rounded-lg border border-neutral-800 bg-neutral-900 px-4 py-3 text-sm outline-none focus:border-cyan-600" name="email" type="email" placeholder="Email" required/>
          <textarea className="md:col-span-2 h-36 rounded-lg border border-neutral-800 bg-neutral-900 px-4 py-3 text-sm outline-none focus:border-cyan-600" name="message" placeholder="Mensaje" required/>
          <Button type="submit" className="md:w-max"><Mail className="mr-2 h-4 w-4"/>Enviar</Button>
        </form>
        <p className="mt-3 text-xs text-neutral-500">Luego podemos cambiar Formspree por Resend/EmailJS o un backend propio.</p>
      </div>
    </section>
  );
}

function Feature({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="rounded-xl border border-neutral-800 bg-neutral-900/40 p-5">
      <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-800">
        {icon}
      </div>
      <div className="text-sm text-neutral-200">{title}</div>
    </div>
  );
}
