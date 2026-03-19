export default function Consultoria() {
  return (
    <section id="consultoria" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Quote callout */}
        <div className="relative bg-gradient-to-br from-brand-orange/15 to-transparent border border-brand-orange/30 rounded-3xl p-10 md:p-16 text-center mb-16 overflow-hidden">
          <div className="absolute inset-0 bg-brand-card opacity-60" />
          <div className="absolute top-6 left-6 text-8xl text-brand-orange/10 font-heading font-extrabold select-none">"</div>

          <div className="relative z-10">
            <p className="font-heading text-2xl md:text-3xl font-bold text-white max-w-3xl mx-auto leading-snug mb-4">
              Marketing sem dados é como dirigir de olhos fechados.
            </p>
            <p className="text-gray-400 max-w-xl mx-auto">
              Descubra exatamente qual público está entrando em contato com sua empresa e potencialize os anúncios para o melhor público-alvo.
            </p>
          </div>
        </div>

        {/* Consultoria card */}
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-brand-orange text-sm font-semibold uppercase tracking-widest mb-3">Consultoria Especializada</p>
            <h2 className="font-heading text-4xl md:text-5xl font-extrabold mb-5">
              Solicite sua Consultoria<br />
              <span className="text-gradient">Google Especializada</span>
            </h2>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Descubra como posicionar sua marca profissionalmente. Aumente o poder de vendas da sua empresa já nos primeiros 30 dias.
            </p>

            <ul className="space-y-3 mb-8">
              {[
                'Realizada por estrategista certificado Google',
                'Ao Vivo e 100% Online',
                'Gravação com acesso liberado por 30 dias',
                'Material complementar para análise',
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-300">
                  <span className="flex-shrink-0 w-5 h-5 bg-brand-orange/20 rounded-full flex items-center justify-center">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#FF6B2B" strokeWidth="3">
                      <path d="M20 6L9 17l-5-5"/>
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <a
              href="https://api.whatsapp.com/send?phone=551340422264&text=Oi!%20Estava%20no%20Site%20e%20Quero%20saber%20sobre%20a%20consultoria"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-brand-orange text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-orange-500 transition-all glow-orange hover:scale-105"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Contratar Consultoria
            </a>
          </div>

          {/* Contact form */}
          <div className="bg-brand-card border border-brand-border rounded-2xl p-8">
            <h3 className="font-heading text-xl font-bold mb-6">Preencha o formulário</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Nome</label>
                <input
                  type="text"
                  className="w-full bg-brand-dark border border-brand-border rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-brand-orange transition-colors"
                  placeholder="Seu nome completo"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Telefone</label>
                <input
                  type="tel"
                  className="w-full bg-brand-dark border border-brand-border rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-brand-orange transition-colors"
                  placeholder="(00) 00000-0000"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Email</label>
                <input
                  type="email"
                  className="w-full bg-brand-dark border border-brand-border rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-brand-orange transition-colors"
                  placeholder="seu@email.com"
                />
              </div>
              <p className="text-gray-600 text-xs leading-relaxed">
                Ao enviar seus dados, sua solicitação passará pela análise de disponibilidade de atendimento. Vagas limitadas e sujeita a contratos de exclusividade.
              </p>
              <a
                href="https://api.whatsapp.com/send?phone=551340422264&text=Oi!%20Estava%20no%20Site%20e%20Quero%20saber%20sobre%20a%20consultoria"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-brand-orange text-white text-center py-4 rounded-xl font-semibold hover:bg-orange-500 transition-colors"
              >
                Solicitar Consultoria Especializada
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
