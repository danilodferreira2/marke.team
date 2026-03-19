import Link from 'next/link'

const services = [
  {
    icon: '👤',
    tag: 'Estratégia',
    title: 'Buyer Persona',
    desc: 'Construímos o perfil do seu cliente ideal para elaborar o plano de marketing correto. Você aprenderá o que atrai e o que impede seu potencial consumidor de comprar.',
    href: null,
    accent: 'from-purple-500/20 to-transparent',
  },
  {
    icon: '🔍',
    tag: 'Google Ads Pro',
    title: 'Tráfego Pago no Google',
    desc: 'Nosso especialista certificado Google com +5 anos de experiência otimiza seus custos e resultados de vendas para negócios locais.',
    href: '/google-ads-pro',
    accent: 'from-blue-500/20 to-transparent',
  },
  {
    icon: '📘',
    tag: 'Facebook Ads Pro',
    title: 'Anúncios no Facebook',
    desc: 'Estratégias inteligentes com metodologia que potencializa os resultados dos negócios locais através da maior plataforma de atenção do mundo.',
    href: '/facebook-ads-pro',
    accent: 'from-indigo-500/20 to-transparent',
  },
  {
    icon: '📊',
    tag: 'Relatórios',
    title: 'Relatórios Inteligentes',
    desc: 'Relatórios semanais para você compreender o comportamento do seu público-alvo e decidir com clareza as medidas ideais para expandir seu negócio.',
    href: null,
    accent: 'from-brand-orange/20 to-transparent',
  },
]

export default function Services() {
  return (
    <section id="servicos" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-brand-orange text-sm font-semibold uppercase tracking-widest mb-3">Nossa estratégia</p>
          <h2 className="font-heading text-4xl md:text-5xl font-extrabold mb-4">
            Anúncios que funcionam para<br />
            <span className="text-gradient">todos os negócios locais</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Negócios locais precisam de estratégias personalizadas e exclusivas — diferentes dos negócios digitais.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {services.map((s, i) => (
            <div
              key={i}
              className="relative bg-brand-card border border-brand-border rounded-2xl p-8 overflow-hidden hover:border-brand-orange/40 transition-all duration-300 group"
            >
              {/* Background accent */}
              <div className={`absolute inset-0 bg-gradient-to-br ${s.accent} opacity-30 group-hover:opacity-50 transition-opacity`} />

              <div className="relative z-10">
                <div className="flex items-start gap-4 mb-4">
                  <div className="text-3xl">{s.icon}</div>
                  <div>
                    <span className="text-brand-orange text-xs font-semibold uppercase tracking-widest">{s.tag}</span>
                    <h3 className="font-heading text-xl font-bold text-white mt-0.5">{s.title}</h3>
                  </div>
                </div>
                <p className="text-gray-400 leading-relaxed">{s.desc}</p>
                {s.href && (
                  <Link
                    href={s.href}
                    className="inline-flex items-center gap-1 text-brand-orange text-sm font-semibold mt-4 hover:gap-2 transition-all"
                  >
                    Saiba mais
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M7 17L17 7M17 7H7M17 7v10"/>
                    </svg>
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
