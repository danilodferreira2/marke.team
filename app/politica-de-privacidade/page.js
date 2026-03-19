import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'

export const metadata = {
  title: 'Política de Privacidade – MarkeTeam',
  description: 'Política de privacidade da MarkeTeam Brasil.',
}

export default function PoliticaPrivacidade() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-24 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-8">
            <Link href="/" className="hover:text-gray-400 transition-colors">Início</Link>
            <span>/</span>
            <span className="text-gray-400">Política de Privacidade</span>
          </div>

          <h1 className="font-heading text-4xl font-extrabold mb-3">Política de <span className="text-gradient">Privacidade</span></h1>
          <p className="text-gray-500 text-sm mb-12">MarkeTeam Brasil · CNPJ: 26.307.625/0001-94</p>

          <div className="prose prose-invert max-w-none space-y-8 text-gray-400 leading-relaxed">
            <section>
              <h2 className="font-heading text-xl font-bold text-white mb-3">1. Informações que coletamos</h2>
              <p>Ao preencher formulários em nosso site, coletamos informações como nome, telefone e endereço de e-mail. Essas informações são utilizadas exclusivamente para entrar em contato com você sobre nossos serviços de marketing digital.</p>
            </section>

            <section>
              <h2 className="font-heading text-xl font-bold text-white mb-3">2. Como utilizamos suas informações</h2>
              <p>Utilizamos suas informações para: responder às suas solicitações de consultoria; enviar comunicações sobre nossos serviços, quando autorizado; melhorar a qualidade dos nossos serviços. Não vendemos, alugamos ou compartilhamos suas informações pessoais com terceiros sem o seu consentimento.</p>
            </section>

            <section>
              <h2 className="font-heading text-xl font-bold text-white mb-3">3. Cookies e rastreamento</h2>
              <p>Nosso site utiliza cookies e pixels de rastreamento (como o Facebook Pixel e Google Analytics) para melhorar a experiência do usuário e analisar o tráfego do site. Você pode desativar cookies nas configurações do seu navegador.</p>
            </section>

            <section>
              <h2 className="font-heading text-xl font-bold text-white mb-3">4. Seus direitos (LGPD)</h2>
              <p>Em conformidade com a Lei Geral de Proteção de Dados (LGPD – Lei nº 13.709/2018), você tem o direito de: acessar, corrigir ou excluir seus dados pessoais; revogar o consentimento a qualquer momento; solicitar a portabilidade dos dados. Para exercer esses direitos, entre em contato conosco pelo e-mail oi@marke.team.</p>
            </section>

            <section>
              <h2 className="font-heading text-xl font-bold text-white mb-3">5. Contato</h2>
              <p>Em caso de dúvidas sobre esta política de privacidade, entre em contato:</p>
              <ul className="mt-3 space-y-1">
                <li>E-mail: <a href="mailto:oi@marke.team" className="text-brand-orange hover:underline">oi@marke.team</a></li>
                <li>Telefone: <a href="tel:01340422264" className="text-brand-orange hover:underline">(13) 4042-2264</a></li>
              </ul>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
