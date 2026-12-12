import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Copy, Heart, ShieldCheck, Stethoscope } from "lucide-react";
import hero from "../assets/coelho-hero.jpg";
import photoA from "../assets/coelho-a.jpg";
import photoB from "../assets/coelho-b.jpg";
import photoC from "../assets/coelho-c.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ajude nosso coelhinho | Campanha solidária" },
      {
        name: "description",
        content:
          "Sua contribuição ajuda a custear avaliação veterinária, cuidados e itens essenciais para o coelhinho.",
      },
      { property: "og:title", content: "Ajude nosso coelhinho" },
      {
        property: "og:description",
        content: "Uma campanha solidária para apoiar os cuidados do coelhinho.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DonationPage,
});

const PIX_KEY = "50f2f765-f330-4c3d-af61-41a929803bcb";
const PIX_HOLDER = "Gumercina Gonçalves";
const amounts = [10, 20, 50, 100];

function DonationPage() {
  const [amount, setAmount] = useState(50);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  async function copyPixKey() {
    try {
      await navigator.clipboard.writeText(PIX_KEY);
      setCopied(true);
      setCopyError(false);
    } catch {
      setCopied(false);
      setCopyError(true);
    }
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#fffaf5] text-[#342820]">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <a href="#" className="flex items-center gap-2 font-display text-xl font-semibold text-[#9b5542]">
          <span aria-hidden="true">🐰</span> Campanha do Coelhinho
        </a>
        <a href="#doar" className="rounded-full bg-[#a95843] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#884532]">
          Fazer uma doação
        </a>
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-14 pt-5 sm:px-8 md:grid-cols-2 md:pb-24 md:pt-12">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#f6e8dc] px-4 py-2 text-sm font-semibold text-[#92513e]">
            <Heart size={16} fill="currentColor" /> Uma corrente de cuidado
          </span>
          <h1 className="mt-6 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl md:text-6xl">
            Um gesto de carinho pode fazer toda a diferença.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[#6d5b50]">
            Estamos reunindo ajuda para garantir os cuidados do nosso coelhinho.
            As contribuições serão destinadas a avaliação veterinária, cuidados
            necessários e itens essenciais para seu bem-estar.
          </p>
          <a href="#doar" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#a95843] px-7 py-4 font-bold text-white shadow-lg shadow-[#a95843]/20 transition hover:-translate-y-0.5 hover:bg-[#884532]">
            Quero ajudar <Heart size={18} />
          </a>
          <p className="mt-4 text-sm text-[#88776c]">Qualquer valor é bem-vindo. Obrigado por compartilhar e apoiar.</p>
        </div>
        <div className="relative">
          <div className="absolute -inset-4 rounded-[2.5rem] bg-[#f3dfce]" />
          <img
            src={hero}
            alt="Coelhinho que inspira esta campanha solidária"
            fetchPriority="high"
            width={1400}
            height={1050}
            className="relative aspect-[4/3] w-full rounded-[2rem] object-cover shadow-xl"
          />
          <div className="absolute -bottom-5 -left-3 rounded-2xl bg-white px-5 py-4 shadow-lg sm:-left-7">
            <p className="font-display text-lg font-semibold text-[#92513e]">Pequenos gestos,</p>
            <p className="text-sm text-[#6d5b50]">grande diferença 🧡</p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#a95843]">Como sua ajuda será usada</p>
            <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">Cuidado em cada etapa</h2>
            <p className="mt-4 leading-7 text-[#75645a]">
              A prioridade é identificar as necessidades do coelhinho com orientação
              profissional e custear os cuidados indicados.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <article className="rounded-3xl bg-[#fff8f1] p-7">
              <div className="flex size-12 items-center justify-center rounded-2xl bg-[#f4e1d2] text-[#a95843]"><Stethoscope size={24} /></div>
              <h3 className="mt-5 font-display text-xl font-semibold">Avaliação veterinária</h3>
              <p className="mt-2 leading-7 text-[#75645a]">Consulta, exames e acompanhamento conforme a orientação do profissional responsável.</p>
            </article>
            <article className="rounded-3xl bg-[#fff8f1] p-7">
              <div className="flex size-12 items-center justify-center rounded-2xl bg-[#f4e1d2] text-[#a95843]"><Heart size={24} /></div>
              <h3 className="mt-5 font-display text-xl font-semibold">Tratamento e cuidados</h3>
              <p className="mt-2 leading-7 text-[#75645a]">Medicamentos e procedimentos somente quando prescritos ou recomendados pelo veterinário.</p>
            </article>
            <article className="rounded-3xl bg-[#fff8f1] p-7">
              <div className="flex size-12 items-center justify-center rounded-2xl bg-[#f4e1d2] text-[#a95843]"><ShieldCheck size={24} /></div>
              <h3 className="mt-5 font-display text-xl font-semibold">Alimentação e bem-estar</h3>
              <p className="mt-2 leading-7 text-[#75645a]">Alimentação adequada, higiene, transporte e outros itens essenciais para o cuidado diário.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#a95843]">Nosso motivo</p>
              <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">Um coelhinho merece cuidado e carinho</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-[#75645a]">As imagens mostram o coelhinho e fazem parte desta campanha de arrecadação.</p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[photoA, photoB, photoC].map((photo, index) => (
              <img
                key={photo}
                src={photo}
                alt={`Foto ${index + 1} do coelhinho`}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-3xl object-cover shadow-sm"
              />
            ))}
          </div>
        </div>
      </section>

      <section id="doar" className="bg-[#f4e7dc] py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#92513e]">Doe via Pix</p>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-tight sm:text-5xl">Sua ajuda chega direto a quem está organizando a campanha.</h2>
            <p className="mt-5 max-w-xl leading-7 text-[#6d5b50]">
              Escolha um valor como referência, copie a chave Pix e faça a transferência
              no aplicativo do seu banco. O valor é definido por você na hora de pagar.
            </p>
            <div className="mt-7 flex items-start gap-3 text-sm leading-6 text-[#6d5b50]">
              <ShieldCheck className="mt-0.5 shrink-0 text-[#92513e]" size={20} />
              <p>Antes de confirmar, confira no seu banco se o destinatário exibido é <strong>{PIX_HOLDER}</strong>.</p>
            </div>
          </div>

          <div className="rounded-[2rem] bg-white p-6 shadow-xl shadow-[#8d6048]/10 sm:p-8">
            <h3 className="font-display text-2xl font-semibold">Escolha quanto deseja doar</h3>
            <div className="mt-5 grid grid-cols-4 gap-2">
              {amounts.map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setAmount(value)}
                  aria-pressed={amount === value}
                  className={`rounded-xl border px-2 py-3 text-sm font-bold transition ${amount === value ? "border-[#a95843] bg-[#a95843] text-white" : "border-[#eadbd0] bg-white text-[#6d5b50] hover:border-[#a95843]"}`}
                >
                  R$ {value}
                </button>
              ))}
            </div>
            <p className="mt-4 rounded-xl bg-[#fff8f1] px-4 py-3 text-sm text-[#75645a]">
              Valor selecionado: <strong className="text-[#92513e]">R$ {amount.toFixed(2).replace(".", ",")}</strong>. Digite esse valor no aplicativo do seu banco.
            </p>
            <div className="mt-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#88776c]">Chave Pix aleatória</p>
              <p className="mt-2 break-all rounded-xl border border-[#eadbd0] bg-[#fffdfb] p-4 font-mono text-sm leading-6">{PIX_KEY}</p>
              <button
                type="button"
                onClick={copyPixKey}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#a95843] px-5 py-4 font-bold text-white transition hover:bg-[#884532]"
              >
                {copied ? <><Check size={19} /> Chave Pix copiada</> : <><Copy size={19} /> Copiar chave Pix</>}
              </button>
              {copyError && <p role="alert" className="mt-3 text-sm text-red-700">Não foi possível copiar automaticamente. Selecione e copie a chave acima.</p>}
              {copied && <p role="status" className="mt-3 text-center text-sm text-[#47734d]">Agora abra o app do seu banco e cole a chave Pix.</p>}
            </div>
            <div className="mt-6 border-t border-[#f0e5dc] pt-5 text-sm text-[#75645a]">
              <p>Destinatária informada</p>
              <p className="mt-1 font-semibold text-[#342820]">{PIX_HOLDER}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <p className="font-display text-2xl font-semibold">Transparência e responsabilidade</p>
          <p className="mt-3 leading-7 text-[#75645a]">
            Esta página não apresenta diagnóstico ou orçamento médico como confirmado.
            Os cuidados e despesas serão definidos com orientação veterinária.
            Guarde o comprovante da sua contribuição e acompanhe as atualizações da campanha
            pelos canais de quem está organizando a arrecadação.
          </p>
          <p className="mt-4 text-sm text-[#88776c]">Agradecemos de coração por ajudar e compartilhar.</p>
        </div>
      </section>

      <footer className="bg-[#342820] px-5 py-8 text-center text-sm text-[#f5e8df]">
        <p className="font-display text-lg font-semibold">Campanha do Coelhinho 🐰</p>
        <p className="mt-2 text-[#d8c6b9]">Feita com carinho. Cada ajuda importa.</p>
      </footer>
    </main>
  );
}
