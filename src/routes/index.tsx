import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import hero from "../assets/coelho-hero.jpg";
import a from "../assets/coelho-a.jpg";
import b from "../assets/coelho-b.jpg";
import c from "../assets/coelho-c.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Doação Coelhinho — Adote um coelho" },
      { name: "description", content: "Coelhinhos vacinados e cheios de amor esperando por um lar. Adote!" },
      { property: "og:title", content: "Doação Coelhinho — Adote um coelho" },
      { property: "og:description", content: "Coelhinhos esperando por um lar. Adote!" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const coelhos = [
  { nome: "Algodão", img: a, idade: "4 meses", jeito: "Calmo e adora colo" },
  { nome: "Cenourinha", img: b, idade: "6 meses", jeito: "Curioso e comilão" },
  { nome: "Biscoito", img: c, idade: "1 ano", jeito: "Brincalhão e esperto" },
];

function Index() {
  const [escolhido, setEscolhido] = useState("");
  const [enviado, setEnviado] = useState(false);

  function enviar(e: FormEvent) {
    e.preventDefault();
    setEnviado(true);
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <span className="font-display text-2xl text-primary">Doação Coelhinho</span>
        <a href="#adotar" className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground">Quero adotar</a>
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-10 md:grid-cols-2">
        <div>
          <h1 className="font-display text-5xl leading-tight md:text-6xl">Um coelhinho está esperando por você</h1>
          <p className="mt-5 text-lg text-muted-foreground">Todos os nossos coelhos são vacinados, castrados e cheios de amor para dar. A adoção é gratuita e responsável.</p>
          <a href="#coelhos" className="mt-8 inline-block rounded-full bg-accent px-6 py-3 font-semibold text-accent-foreground">Conhecer os coelhos</a>
        </div>
        <img src={hero} alt="Coelhinho sentado na grama" fetchPriority="high" width={1400} height={800} className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-lg" />
      </section>

      <section id="coelhos" className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="font-display text-4xl">Coelhos para adoção</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {coelhos.map((k) => (
            <article key={k.nome} className="overflow-hidden rounded-3xl bg-card shadow-sm">
              <img src={k.img} alt={`Coelho ${k.nome}`} loading="lazy" className="aspect-square w-full object-cover" />
              <div className="p-5">
                <h3 className="font-display text-2xl">{k.nome}</h3>
                <p className="text-sm text-muted-foreground">{k.idade} · {k.jeito}</p>
                <a href="#adotar" onClick={() => setEscolhido(k.nome)} className="mt-4 inline-block rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Adotar {k.nome}</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="adotar" className="bg-secondary py-16">
        <div className="mx-auto max-w-xl px-6">
          <h2 className="font-display text-4xl">Pedido de adoção</h2>
          {enviado ? (
            <p className="mt-6 rounded-2xl bg-card p-6 text-lg">Obrigado! Recebemos seu pedido e entraremos em contato em breve. 🐰</p>
          ) : (
            <form onSubmit={enviar} className="mt-6 grid gap-4">
              <label className="grid gap-1 text-sm font-medium">Seu nome<input required className="rounded-xl border bg-card px-4 py-3" /></label>
              <label className="grid gap-1 text-sm font-medium">WhatsApp<input required type="tel" className="rounded-xl border bg-card px-4 py-3" /></label>
              <label className="grid gap-1 text-sm font-medium">Coelho escolhido
                <select value={escolhido} onChange={(e) => setEscolhido(e.target.value)} className="rounded-xl border bg-card px-4 py-3">
                  <option value="">Ainda não sei</option>
                  {coelhos.map((k) => <option key={k.nome}>{k.nome}</option>)}
                </select>
              </label>
              <button className="rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground">Enviar pedido</button>
            </form>
          )}
        </div>
      </section>

      <footer className="py-8 text-center text-sm text-muted-foreground">Doação Coelhinho · Adoção responsável</footer>
    </main>
  );
}
