const reviews = [
  {
    name: 'Clínica Odontológica',
    role: 'Negócio local · Natal/RN',
    text: 'Em menos de 30 dias nossa agenda estava lotada. A MarkeTeam entendeu exatamente o que precisávamos e criou uma campanha que realmente funciona.',
    stars: 5,
  },
  {
    name: 'Consultório Médico',
    role: 'Negócio local · Brasil',
    text: 'Profissionalismo e transparência em cada etapa. Os relatórios semanais nos deram clareza total sobre os resultados das nossas campanhas.',
    stars: 5,
  },
  {
    name: 'Empresa de Serviços',
    role: 'Negócio local · Equador',
    text: 'Aumentamos nossos leads em mais de 3x. O briefing personalizado fez toda a diferença — eles realmente entenderam nosso negócio.',
    stars: 5,
  },
]

function Stars({ count }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#FF6B2B">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      ))}
    </div>
  )
}

export default function SocialProof() {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-border to-transparent" />

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-brand-orange text-sm font-semibold uppercase tracking-widest mb-3">Histórias de sucesso</p>
          <h2 className="font-heading text-4xl md:text-5xl font-extrabold mb-4">
            Ajudando <span className="text-gradient">+30 empresas</span><br />a serem encontradas
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Com mais de 30 empresas impactadas, a MarkeTeam se tornou especialista em negócios locais em todo o Brasil e Equador.
          </p>
        </div>

        {/* Review cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {reviews.map((r, i) => (
            <div key={i} className="bg-brand-card border border-brand-border rounded-2xl p-7 flex flex-col gap-4 hover:border-brand-orange/30 transition-colors">
              <Stars count={r.stars} />
              <p className="text-gray-300 leading-relaxed flex-1">"{r.text}"</p>
              <div>
                <p className="font-semibold text-white text-sm">{r.name}</p>
                <p className="text-gray-600 text-xs mt-0.5">{r.role}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Google Maps CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://goo.gl/maps/vwwGtyD1nGovHrn39"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-brand-border text-gray-300 px-6 py-3 rounded-full hover:border-brand-orange hover:text-white transition-all text-sm font-medium"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
            </svg>
            Ver todas as avaliações no Google
          </a>
          <a
            href="https://api.whatsapp.com/send?phone=551340422264&text=Oi!%20Estava%20no%20Site%20e%20Quero%20saber%20sobre%20a%20consultoria"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-brand-orange text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-orange-500 transition-all"
          >
            Quero ser o próximo caso de sucesso
          </a>
        </div>
      </div>
    </section>
  )
}
