export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden noise-bg pt-20">
      {/* Background mesh */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-orange/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-orange-400/5 rounded-full blur-[100px]" />
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,107,43,0.4) 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-brand-card border border-brand-orange/30 text-brand-orange px-4 py-2 rounded-full text-sm font-medium mb-8 animate-fade-up">
          <span className="w-2 h-2 bg-brand-orange rounded-full animate-pulse inline-block" />
          Vagas limitadas · Sujeita a análise
        </div>

        {/* Headline */}
        <h1 className="font-heading text-5xl md:text-7xl font-extrabold leading-[1.05] mb-6 animate-fade-up" style={{ animationDelay: '0.1s', opacity: 0 }}>
          Divulgue sua empresa.<br />
          <span className="text-gradient">Alcance mais clientes.</span>
        </h1>

        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 animate-fade-up" style={{ animationDelay: '0.2s', opacity: 0 }}>
          Descubra o que está impedindo seu negócio de crescer e qual é a melhor solução personalizada para você.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up" style={{ animationDelay: '0.3s', opacity: 0 }}>
          <a
            href="https://api.whatsapp.com/send?phone=551340422264&text=Oi!%20Estava%20no%20Site%20e%20Quero%20saber%20sobre%20a%20consultoria"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-brand-orange text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-orange-500 transition-all glow-orange hover:scale-105"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Solicitar Consultoria
          </a>
          <a
            href="#servicos"
            className="inline-flex items-center justify-center gap-2 border border-brand-border text-gray-300 px-8 py-4 rounded-full font-semibold text-lg hover:border-brand-orange hover:text-white transition-all"
          >
            Conhecer serviços
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17L17 7M17 7H7M17 7v10"/>
            </svg>
          </a>
        </div>

        {/* Trust badges */}
        <div className="flex flex-wrap justify-center gap-6 mt-16 animate-fade-up" style={{ animationDelay: '0.4s', opacity: 0 }}>
          {[
            { icon: '🏆', label: 'Certificado Google' },
            { icon: '📊', label: '+109 campanhas' },
            { icon: '💰', label: 'R$200k gerenciados' },
            { icon: '🌎', label: 'Brasil & Equador' },
          ].map((b, i) => (
            <div key={i} className="flex items-center gap-2 bg-brand-card border border-brand-border px-4 py-2 rounded-full text-sm text-gray-400">
              <span>{b.icon}</span>
              <span>{b.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-6 h-10 border-2 border-brand-border rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-brand-orange rounded-full" />
        </div>
      </div>
    </section>
  )
}
