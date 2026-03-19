import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'

export const metadata = {
  title: 'Google Ads Pro – MarkeTeam',
  description: 'Mostre sua empresa quando as pessoas procurarem o que você oferece. Campanhas Google Ads gerenciadas por especialista certificado.',
}

const waUrl = 'https://api.whatsapp.com/send?phone=551340422264&text=Oi!%20Estava%20no%20Site%20e%20Quero%20saber%20sobre%20o%20Google%20Ads%20Pro'

export default function GoogleAdsPro() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden pt-28 pb-20 px-6">
          <div className="absolute inset-0 z-0">
            <div className="absolute top-1/3 left-1/3 w-[500px] h-[500px] bg-blue-500/8 rounded-full blur-[140px]" />
            <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-brand-orange/8 rounded-full blur-[100px]" />
            <div className="absolute inset-0 opacity-[0.03]"
              style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,107,43,0.5) 1px, transparent 0)', backgroundSize: '40px 40px' }} />
          </div>
          <div className="relative z-10 max-w-5xl mx-auto text-center">
            <div className="flex items-center justify-center gap-2 text-sm text-gray-500 mb-6">
              <Link href="/" className="hover:text-gray-300 transition-colors">Início</Link>
              <span>/</span>
              <span className="text-gray-400">Google Ads Pro</span>
            </div>
            <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 text-blue-400 px-4 py-2 rounded-full text-sm font-medium mb-6">
              🔍 Pacote de Serviços
            </div>
            <h1 className="font-heading text-5xl md:text-7xl font-extrabold leading-tight mb-6">
              Google Ads <span className="text-gradient">Pro</span>
            </h1>
            <p className="text-gray-300 text-xl max-w-2xl mx-auto mb-3">
              Mostre sua empresa quando as pessoas procurarem o que você oferece.
            </p>
            <p className="text-gray-500 max-w-2xl mx-auto mb-10">
              É no Google que as pessoas pesquisam o que fazer, aonde ir e o que comprar. Seu anúncio pode ser exibido na maior plataforma de buscas do mundo <strong className="text-gray-300">no momento exato</strong> em que uma pessoa estiver pesquisando produtos e serviços como os seus.
            </p>
            <a href={waUrl} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-brand-orange text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-orange-500 transition-all glow-orange hover:scale-105">
              Contratar Google Ads Pro
            </a>
            <p className="text-gray-600 text-sm mt-3">Vagas disponíveis são limitadas e sujeita a análise.</p>
          </div>
        </section>

        {/* Counter banner */}
        <div className="bg-brand-card border-y border-brand-border py-12 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <p className="font-heading text-6xl md:text-7xl font-extrabold text-gradient mb-2">+109</p>
            <p className="text-gray-400 text-lg">campanhas vencedoras em todo Brasil e Equador</p>
          </div>
        </div>

        {/* Processos */}
        <section className="py-24 px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <p className="text-brand-orange text-sm font-semibold uppercase tracking-widest mb-3">Estratégias personalizadas para sua empresa</p>
              <h2 className="font-heading text-4xl md:text-5xl font-extrabold mb-4">Nossos Processos</h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                Todo o processo de criação de campanhas é estruturado a partir de reuniões para construção de briefing. Esta metodologia garante maior qualidade nas informações e melhores resultados.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-16">
              {[
                {
                  icon: '🤝',
                  title: 'Briefing Personalizado',
                  desc: 'Reuniões dedicadas para entender profundamente seu negócio, público e objetivos. Nenhuma campanha começa sem um briefing completo.',
                },
                {
                  icon: '🛠️',
                  title: 'Ferramentas sob Medida',
                  desc: 'Todas as ferramentas digitais são implementadas de forma personalizada de acordo com a estratégia ideal para cada cliente e segmento.',
                },
                {
                  icon: '📊',
                  title: 'Relatórios Inteligentes',
                  desc: 'Canal de acesso para consultorias online semanais e mensais com relatórios inteligentes para o pleno acompanhamento dos resultados.',
                },
                {
                  icon: '⭐',
                  title: 'Pacote Premium Exclusivo',
                  desc: 'Atendimento privilegiado com acesso direto e ilimitado ao consultor Google e contratos de exclusividade por segmento de mercado.',
                },
              ].map((item, i) => (
                <div key={i} className="bg-brand-card border border-brand-border rounded-2xl p-7 hover:border-brand-orange/30 transition-all group relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative z-10">
                    <div className="text-3xl mb-3">{item.icon}</div>
                    <h3 className="font-heading text-lg font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Quote callout */}
            <div className="relative bg-gradient-to-br from-brand-orange/10 to-transparent border border-brand-orange/20 rounded-3xl p-10 md:p-14 text-center overflow-hidden mb-16">
              <div className="absolute inset-0 bg-brand-card opacity-70" />
              <div className="relative z-10">
                <p className="font-heading text-2xl md:text-3xl font-bold text-white mb-3">
                  Marketing sem dados é como dirigir de olhos fechados.
                </p>
                <p className="text-gray-400 max-w-2xl mx-auto">
                  Posicione sua empresa na internet e seja encontrado por clientes no exato momento em que eles pesquisarem no Google. Pague somente quando clicarem para visitar seu site ou ligarem para sua empresa.
                </p>
              </div>
            </div>

            {/* Consultoria CTA */}
            <div className="bg-brand-card border border-brand-border rounded-3xl p-10">
              <div className="grid md:grid-cols-2 gap-10 items-center">
                <div>
                  <p className="text-brand-orange text-sm font-semibold uppercase tracking-widest mb-3">Consultoria Especializada Google</p>
                  <h3 className="font-heading text-3xl font-extrabold mb-4">
                    Receba consultoria personalizada<br />para sua empresa
                  </h3>
                  <ul className="space-y-3 mb-6">
                    {[
                      'Realizada por estrategista certificado Google',
                      'Ao Vivo e 100% Online',
                      'Gravação com acesso liberado por 30 dias',
                      'Material complementar para análise',
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-gray-300 text-sm">
                        <span className="flex-shrink-0 w-5 h-5 bg-brand-orange/20 rounded-full flex items-center justify-center">
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#FF6B2B" strokeWidth="3"><path d="M20 6L9 17l-5-5"/></svg>
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <a href={waUrl} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-brand-orange text-white px-7 py-3.5 rounded-full font-semibold hover:bg-orange-500 transition-all">
                    Contratar Consultoria Google
                  </a>
                  <p className="text-gray-600 text-xs mt-2">Vagas limitadas · sujeita a análise</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { value: '5+', label: 'Anos de experiência' },
                    { value: '109+', label: 'Campanhas criadas' },
                    { value: 'R$200k', label: 'Gerenciados' },
                    { value: '30+', label: 'Empresas atendidas' },
                  ].map((s, i) => (
                    <div key={i} className="bg-brand-dark border border-brand-border rounded-xl p-5 text-center">
                      <p className="font-heading text-3xl font-extrabold text-gradient mb-1">{s.value}</p>
                      <p className="text-gray-500 text-xs">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />

      <a href={waUrl} target="_blank" rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg hover:bg-green-400 transition-colors hover:scale-110">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </>
  )
}
