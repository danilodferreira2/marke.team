const stats = [
  { value: '30+', label: 'Empresas impactadas' },
  { value: '109+', label: 'Campanhas vencedoras' },
  { value: 'R$200k', label: 'Em anúncios gerenciados' },
  { value: '6 anos', label: 'De experiência' },
]

export default function Stats() {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      {/* Decorative line */}
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-orange/40 to-transparent" />

      <div className="max-w-6xl mx-auto">
        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((s, i) => (
            <div key={i} className="text-center">
              <p className="font-heading text-4xl md:text-5xl font-extrabold text-gradient mb-2">{s.value}</p>
              <p className="text-gray-500 text-sm">{s.label}</p>
            </div>
          ))}
        </div>

        {/* "Seja encontrado" section */}
        <div className="grid md:grid-cols-2 gap-12 items-center bg-brand-card border border-brand-border rounded-3xl p-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange/5 rounded-full blur-[80px]" />
          
          <div className="relative z-10">
            <p className="text-brand-orange text-sm font-semibold uppercase tracking-widest mb-3">Por que a MarkeTeam?</p>
            <h2 className="font-heading text-3xl md:text-4xl font-extrabold mb-5">
              Seja <span className="text-gradient">encontrado.</span>
            </h2>
            <p className="text-gray-400 leading-relaxed mb-6">
              88% dos brasileiros pesquisam serviços e produtos no Google — mas muitas pessoas não sabem que sua empresa existe.
              Por isso há 6 anos ajudamos empresas a serem encontradas com estratégias personalizadas.
            </p>
            <a
              href="https://api.whatsapp.com/send?phone=551340422264&text=Oi!%20Estava%20no%20Site%20e%20Quero%20saber%20sobre%20a%20consultoria"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-brand-orange text-white px-6 py-3 rounded-full font-semibold hover:bg-orange-500 transition-all"
            >
              Solicitar consultoria
            </a>
          </div>

          <div className="relative z-10 grid grid-cols-2 gap-4">
            {[
              { icon: '🎯', text: 'Estratégias personalizadas por nicho' },
              { icon: '📍', text: 'Foco em negócios locais' },
              { icon: '✅', text: 'Especialista certificado Google' },
              { icon: '📈', text: 'Relatórios semanais de performance' },
            ].map((item, i) => (
              <div key={i} className="bg-brand-dark border border-brand-border rounded-xl p-4">
                <div className="text-2xl mb-2">{item.icon}</div>
                <p className="text-gray-300 text-sm leading-snug">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
