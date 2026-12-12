import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import hero from "../assets/coelho-hero.jpg";
import a from "../assets/coelho-a.jpg";
import b from "../assets/coelho-b.jpg";
import c from "../assets/coelho-c.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Doação Coelhinho — Ajude nosso abrigo de coelhos" },
      { name: "description", content: "Doe para o abrigo e ajude a cuidar de coelhinhos resgatados." },
      { property: "og:title", content: "Doação Coelhinho — Ajude nosso abrigo de coelhos" },
      { property: "og:description", content: "Doe e ajude a cuidar de coelhinhos resgatados." },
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

const valores = [20, 50, 100, 200];
const CHAVE_PIX = "doacoes@doacaocoelhinho.com.br";

function Index() {
  const [valor, setValor] = useState(50);
  const [copiado, setCopiado] = useState(false);

  async function copiar() {
    await navigator.clipboard.writeText(CHAVE_PIX);
    setCopiado(true);
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <span className="font-display text-2xl text-primary">Doação Coelhinho</span>
        <a href="#doar" className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground">Quero doar</a>
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-10 md:grid-cols-2">
        <div>
          <h1 className="font-display text-5xl leading-tight md:text-6xl">Sua doação enche a toca de carinho</h1>
          <p className="mt-5 text-lg text-muted-foreground">Nosso abrigo resgata e cuida de coelhinhos abandonados. Cada real vira feno, vacina e atendimento veterinário.</p>
          <a href="#doar" className="mt-8 inline-block rounded-full bg-accent px-6 py-3 font-semibold text-accent-foreground">Doar agora</a>
        </div>
        <img src={hero} alt="Coelhinho sentado na grama" fetchPriority="high" width={1400} height={800} className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-lg" />
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="font-display text-4xl">Quem você ajuda</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {coelhos.map((k) => (
            <article key={k.nome} className="overflow-hidden rounded-3xl bg-card shadow-sm">
              <img src={k.img} alt={`Coelho ${k.nome}`} loading="lazy" className="aspect-square w-full object-cover" />
              <div className="p-5">
                <h3 className="font-display text-2xl">{k.nome}</h3>
                <p className="text-sm text-muted-foreground">{k.idade} · {k.jeito}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="doar" className="bg-secondary py-16">
        <div className="mx-auto max-w-xl px-6">
          <h2 className="font-display text-4xl">Faça sua doação</h2>
          <p className="mt-2 text-muted-foreground">Escolha um valor e doe via PIX.</p>
          <div className="mt-6 grid grid-cols-4 gap-3">
            {valores.map((v) => (
              <button key={v} type="button" onClick={() => setValor(v)} aria-pressed={valor === v}
                className={`rounded-2xl px-3 py-4 font-display text-xl ${valor === v ? "bg-primary text-primary-foreground" : "bg-card"}`}>
                R$ {v}
              </button>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted-foreground">R$ {valor} garante {valor >= 100 ? "uma consulta veterinária" : "feno e verduras para um coelho por " + valor / 10 + " dias"}.</p>
          <div className="mt-6 rounded-2xl bg-card p-5">
            <p className="text-sm font-medium">Chave PIX</p>
            <p className="mt-1 break-all font-display text-lg">{CHAVE_PIX}</p>
            <button type="button" onClick={copiar} className="mt-4 w-full rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground">
              {copiado ? "Chave copiada! Obrigado 🐰" : `Copiar chave e doar R$ ${valor}`}
            </button>
          </div>
        </div>
      </section>

      <footer className="py-8 text-center text-sm text-muted-foreground">Doação Coelhinho · Abrigo de coelhos resgatados</footer>
    </main>
  );
}
