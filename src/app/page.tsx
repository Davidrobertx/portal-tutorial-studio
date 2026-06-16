const steps = [
  {
    number: 1,
    title: "Acessar o Portal",
    subtitle:
      "O primeiro passo é simples: pesquise por aluno.sereduc.com no seu navegador.",
  },
  {
    number: 2,
    title: "Entrar com seus dados",
    subtitle: "Informe seu login e senha para acessar o Portal do Aluno.",
  },
  {
    number: 3,
    title: "Escolher o menu",
    subtitle: "Depois de entrar, escolha o menu que deseja acessar.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#07111F] px-6 py-8 text-white">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.35em] text-emerald-400">
            Portal Tutorial Studio
          </p>

          <h1 className="text-4xl font-black tracking-tight md:text-6xl">
            Gerador de vídeos tutoriais passo a passo
          </h1>

          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-300">
            Adicione print, legenda, narração e destaque. O sistema monta o
            vídeo automaticamente em um formato visual padronizado.
          </p>
        </header>

        <section className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="rounded-[32px] border border-white/10 bg-white/5 p-5 shadow-2xl">
            <div className="overflow-hidden rounded-[26px] bg-gradient-to-br from-orange-300 via-pink-400 to-blue-500 p-8">
              <div className="mx-auto max-w-4xl overflow-hidden rounded-xl bg-[#101827] shadow-2xl">
                <div className="flex items-center gap-2 border-b border-white/10 bg-[#0B1220] px-4 py-3">
                  <span className="h-3 w-3 rounded-full bg-red-400" />
                  <span className="h-3 w-3 rounded-full bg-yellow-400" />
                  <span className="h-3 w-3 rounded-full bg-green-400" />

                  <div className="ml-4 flex-1 rounded-md border border-red-500 bg-[#1F2937] px-3 py-1.5 text-sm text-slate-200 shadow-[0_0_24px_rgba(239,68,68,0.35)]">
                    aluno.sereduc.com
                  </div>
                </div>

                <div className="flex h-72 items-center justify-center bg-[#111827]">
                  <div className="text-center">
                    <div className="mb-5 text-5xl font-bold tracking-tight text-white">
                      Google
                    </div>

                    <div className="mx-auto h-10 w-80 rounded-full bg-white/90" />

                    <div className="mt-6 flex justify-center gap-3">
                      <div className="h-8 w-32 rounded bg-white/20" />
                      <div className="h-8 w-32 rounded bg-white/20" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mx-auto mt-6 max-w-4xl rounded-3xl bg-white px-8 py-6 text-center shadow-xl">
                <p className="text-lg leading-relaxed text-slate-900">
                  O primeiro passo é simples: pesquise por{" "}
                  <strong>aluno.sereduc.com</strong> no seu navegador.
                </p>
              </div>
            </div>
          </div>

          <aside className="rounded-[32px] border border-white/10 bg-white/5 p-6">
            <h2 className="mb-5 text-2xl font-bold">Passos do tutorial</h2>

            <div className="space-y-4">
              {steps.map((step) => (
                <article
                  key={step.number}
                  className="rounded-2xl border border-white/10 bg-[#101827] p-4"
                >
                  <div className="mb-3 flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500 text-sm font-black text-white">
                      {step.number}
                    </span>

                    <h3 className="font-bold">{step.title}</h3>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-300">
                    {step.subtitle}
                  </p>
                </article>
              ))}
            </div>

            <button className="mt-6 w-full rounded-2xl bg-emerald-500 px-5 py-4 font-black text-white shadow-lg shadow-emerald-950/40 transition hover:bg-emerald-600">
              Adicionar passo
            </button>
          </aside>
        </section>
      </div>
    </main>
  );
}
