interface BrandHeroProps {
  mode?: 'register' | 'login';
}

const VALUE_PILLARS = [
  {
    number: '01.',
    title: 'Bootcamps e formações práticas',
    description:
      'Trilhas estruturadas com desafios de código, mentorias ao vivo e projetos avaliados por especialistas.',
  },
  {
    number: '02.',
    title: 'Portfólio real em React e TypeScript',
    description:
      'Desenvolva aplicações completas com arquitetura limpa, formulários acessíveis e integração com APIs REST.',
  },
  {
    number: '03.',
    title: 'Conexão com empresas de tecnologia',
    description:
      'Perfil público com certificados verificáveis, evolução por XP e participação em programas de contratação.',
  },
] as const;

export function BrandHero({ mode = 'register' }: BrandHeroProps) {
  return (
    <section
      aria-labelledby="dio-hero-heading"
      className="flex flex-col justify-between space-y-8 pt-2 lg:pr-6"
    >
      <div className="space-y-5">
        <div
          aria-hidden="true"
          className="h-1 w-16 rounded-full bg-[#E4105D]"
        />

        <h1
          id="dio-hero-heading"
          className="max-w-xl text-balance font-display text-[clamp(2rem,3.3vw,2.85rem)] font-bold leading-[1.15] tracking-tight text-white"
        >
          A plataforma para você aprender com experts, dominar as principais
          tecnologias e entrar mais rápido nas empresas mais desejadas.
        </h1>

        <p className="max-w-lg text-base leading-relaxed text-[#C5C0D6]">
          {mode === 'register'
            ? 'Crie sua conta gratuita para acompanhar trilhas de front-end, publicar seus desafios no GitHub e conquistar certificações reconhecidas pelo mercado.'
            : 'Retome seus bootcamps, acompanhe seu progresso na trilha React e acesse os projetos do seu portfólio.'}
        </p>
      </div>

      <ol className="divide-y divide-white/10 border-t border-white/10">
        {VALUE_PILLARS.map((pillar) => (
          <li key={pillar.number} className="py-4">
            <h2 className="font-display text-base font-semibold text-white">
              <span className="mr-2 tabular-nums text-[#E4105D]">
                {pillar.number}
              </span>
              {pillar.title}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#B3ADC6]">
              {pillar.description}
            </p>
          </li>
        ))}
      </ol>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-xs font-medium text-[#A8A1BE] tabular-nums">
        <span>+1.000.000 devs na comunidade</span>
        <span aria-hidden="true">·</span>
        <span>+500 empresas parceiras</span>
        <span aria-hidden="true">·</span>
        <span>Certificação gratuita e verificável</span>
      </div>
    </section>
  );
}
