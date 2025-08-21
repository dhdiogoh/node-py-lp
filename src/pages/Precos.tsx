import { Zap, CheckCircle, HelpCircle, Heart, Users, Lightbulb } from 'lucide-react';

const Precos = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-hero text-white mb-6">100% Gratuito</h1>
            <p className="text-xl text-blue-100 leading-relaxed">
              Acesse todos os recursos do FluxFlow sem pagar nada. Automação Python + IA, 
              publicação de APIs, integrações ilimitadas e muito mais. Tudo gratuito durante nossa fase inicial.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto">
            <div className="card-feature text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-primary opacity-5"></div>
              <div className="relative">
                <div className="inline-flex items-center space-x-2 bg-gradient-primary text-white px-6 py-3 rounded-full mb-8">
                  <Zap className="w-5 h-5" />
                  <span className="font-bold text-lg">FluxFlow Free</span>
                </div>
                
                <div className="mb-8">
                  <div className="text-6xl font-bold text-foreground mb-2">R$ 0</div>
                  <div className="text-xl text-muted-foreground">para sempre</div>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mb-8 text-left">
                  {[
                    'Fluxos Python + IA ilimitados',
                    'Publicação como APIs/Webhooks',
                    'Integrações com qualquer sistema',
                    'Código gerado automaticamente',
                    'Suporte via Discord',
                    'Analytics completo',
                    'Acesso mobile',
                    'Sem limitações de execução'
                  ].map((feature, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
                      <span className="text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                <a
                  href="https://app.fluxflow.com.br/auth/cadastro"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-hero w-full justify-center mb-6 text-lg"
                >
                  Começar Gratuitamente
                </a>
                
                <p className="text-lg text-muted-foreground">
                  🎉 Sem cartão de crédito necessário
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Free Section */}
      <section className="py-20 bg-surface">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-section mb-6">Por Que é Gratuito?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Entenda os motivos por trás da nossa decisão de oferecer FluxFlow gratuitamente
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Lightbulb,
                title: 'Fase Inicial',
                description: 'Estamos em desenvolvimento ativo e queremos que você experimente todos os recursos sem barreiras financeiras.',
                gradient: 'from-blue-500 to-purple-600'
              },
              {
                icon: Users,
                title: 'Feedback Valioso',
                description: 'Sua experiência e sugestões são fundamentais para aperfeiçoarmos a plataforma e criar a melhor ferramenta de automação.',
                gradient: 'from-purple-500 to-pink-600'
              },
              {
                icon: Heart,
                title: 'Democratização',
                description: 'Acreditamos que automação inteligente deve ser acessível a todos, independente do tamanho da empresa ou orçamento.',
                gradient: 'from-pink-500 to-red-600'
              }
            ].map((reason, index) => (
              <div key={index} className="card-feature text-center">
                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${reason.gradient} mb-6`}>
                  <reason.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">{reason.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-section mb-6">Perguntas Frequentes</h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                question: 'Por quanto tempo será gratuito?',
                answer: 'Durante toda nossa fase inicial. Quando implementarmos planos pagos, usuários atuais manterão acesso gratuito a recursos essenciais.'
              },
              {
                question: 'Há limites de uso na versão gratuita?',
                answer: 'Não! Você pode criar fluxos ilimitados, fazer integrações ilimitadas e executar quantas vezes precisar. Sem restrições artificiais.'
              },
              {
                question: 'Preciso de cartão de crédito?',
                answer: 'Absolutamente não. O cadastro é 100% gratuito e não solicitamos nenhum dado de pagamento.'
              },
              {
                question: 'Que tipo de suporte está incluído?',
                answer: 'Suporte completo via Discord community, com nossa equipe respondendo em português durante horário comercial.'
              },
              {
                question: 'Posso usar comercialmente?',
                answer: 'Sim! Você pode usar FluxFlow para projetos pessoais, empresariais e comerciais sem qualquer restrição.'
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

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-2xl mx-auto space-y-8">
            <h2 className="text-4xl font-bold text-white">
              Comece Sua Jornada Gratuita
            </h2>
            <p className="text-xl text-blue-100">
              Sem compromissos, sem cartão de crédito. Apenas automação Python + IA poderosa.
            </p>
            <a
              href="https://app.fluxflow.com.br/auth/cadastro"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hero text-lg"
            >
              Cadastrar Gratuitamente
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Precos;