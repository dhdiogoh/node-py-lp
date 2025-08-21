import { MessageCircle, Mail, MapPin, Clock, Zap, Users, Lightbulb, HelpCircle } from 'lucide-react';

const Contato = () => {
  return (
    <>
      {/* Discord Community Highlight */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8">
              <MessageCircle className="w-4 h-4 text-cyan-400" />
              <span className="text-white text-sm font-medium">Comunidade Ativa</span>
            </div>
            
            <h1 className="text-hero text-white mb-6">
              Junte-se à Nossa{' '}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Comunidade Discord
              </span>
            </h1>
            
            <p className="text-xl text-blue-100 leading-relaxed mb-8">
              Suporte em tempo real, networking com outros usuários e acesso direto à nossa equipe. 
              A forma mais rápida de obter ajuda!
            </p>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {[
                { icon: Zap, text: 'Suporte instantâneo' },
                { icon: Users, text: 'Comunidade ativa' },
                { icon: Lightbulb, text: 'Dicas exclusivas' }
              ].map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg px-4 py-3"
                >
                  <benefit.icon className="w-5 h-5 text-cyan-400" />
                  <span className="text-white font-medium">{benefit.text}</span>
                </div>
              ))}
            </div>

            <a
              href="https://discord.gg/p4tsJKKagD"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hero text-lg inline-flex items-center space-x-3"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Entrar no Discord Agora</span>
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-section mb-6">Outras Formas de Contato</h2>
            <p className="text-xl text-muted-foreground">
              Escolha a melhor forma de entrar em contato conosco
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="card-feature">
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-gradient-primary text-white p-3 rounded-xl">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">Discord Community</h3>
              </div>
              <p className="text-muted-foreground mb-4">
                Suporte instantâneo e comunidade ativa de desenvolvedores e usuários.
              </p>
              <a
                href="https://discord.gg/p4tsJKKagD"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:text-primary-dark font-medium"
              >
                discord.gg/p4tsJKKagD
              </a>
            </div>

            <div className="card-feature">
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-3 rounded-xl">
                  <Mail className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">Email</h3>
              </div>
              <p className="text-muted-foreground mb-4">
                Para questões mais complexas ou suporte empresarial.
              </p>
              <a
                href="mailto:contato@fluxflow.com.br"
                className="text-primary hover:text-primary-dark font-medium"
              >
                contato@fluxflow.com.br
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Support Options */}
      <section className="py-20 bg-surface">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: MapPin,
                title: 'Localização',
                info: 'São Paulo, SP - Brasil',
                detail: 'Atendimento remoto'
              },
              {
                icon: Clock,
                title: 'Horário de Atendimento',
                info: 'Segunda a Sexta: 9h às 18h (BRT)',
                detail: 'Discord 24/7'
              },
              {
                icon: MessageCircle,
                title: 'Resposta Média',
                info: 'Discord: < 30 minutos',
                detail: 'Email: < 24 horas'
              },
              {
                icon: Users,
                title: 'Idiomas',
                info: 'Português (nativo)',
                detail: 'Inglês (técnico)'
              }
            ].map((option, index) => (
              <div key={index} className="text-center">
                <div className="bg-gradient-primary text-white p-3 rounded-xl w-fit mx-auto mb-4">
                  <option.icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{option.title}</h3>
                <p className="text-muted-foreground text-sm mb-1">{option.info}</p>
                <p className="text-muted-foreground text-xs">{option.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-section mb-6">Perguntas sobre Suporte</h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                question: 'Qual a melhor forma de obter suporte?',
                answer: 'Discord é nossa forma principal de suporte. Nossa equipe e comunidade estão sempre ativas para ajudar rapidamente.'
              },
              {
                question: 'Vocês oferecem suporte em português?',
                answer: 'Sim! Toda nossa equipe é brasileira e oferecemos suporte completo em português, tanto no Discord quanto por email.'
              },
              {
                question: 'Posso agendar uma demonstração?',
                answer: 'Claro! Entre no Discord e mencione que gostaria de uma demo. Nossa equipe pode agendar uma sessão personalizada.'
              },
              {
                question: 'Há suporte para implementação?',
                answer: 'Sim, ajudamos com implementação através do Discord. Para projetos grandes, podemos oferecer suporte dedicado.'
              },
              {
                question: 'Como reportar bugs ou sugerir melhorias?',
                answer: 'Use o Discord para reportar bugs ou sugerir melhorias. Temos canais específicos para feedback e nossa equipe responde rapidamente.'
              }
            ].map((faq, index) => (
              <div key={index} className="card-feature">
                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 text-primary p-2 rounded-lg flex-shrink-0">
                    <HelpCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{faq.question}</h3>
                    <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-2xl mx-auto space-y-8">
            <h2 className="text-4xl font-bold text-white">
              Pronto para Começar?
            </h2>
            <p className="text-xl text-blue-100">
              Junte-se à nossa comunidade e comece a criar automações Python + IA hoje mesmo
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://discord.gg/p4tsJKKagD"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20"
              >
                Entrar no Discord
              </a>
              <a
                href="https://app.fluxflow.com.br/auth/cadastro"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-hero"
              >
                Começar Grátis
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contato;