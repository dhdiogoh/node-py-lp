import { Building2, Target, Eye, Heart, Users, BarChart3, Clock, Award } from 'lucide-react';

const Empresa = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8">
              <Building2 className="w-4 h-4 text-cyan-400" />
              <span className="text-white text-sm font-medium">CNPJ: 59.387.507/0001-92</span>
            </div>
            
            <h1 className="text-hero text-white mb-6">
              Desenvolvido pela{' '}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Eli Correa Sistemas
              </span>
            </h1>
            
            <p className="text-xl text-blue-100 leading-relaxed">
              FluxFlow é um produto da Eli Correa Sistemas. Combinamos anos de experiência 
              em sistemas empresariais com inovação em automação Python + IA.
            </p>
          </div>
        </div>
      </section>

      {/* About Company */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: 'Nossa Missão',
                description: 'Democratizar a automação inteligente, tornando Python + IA acessível para empresas de todos os tamanhos através de soluções visuais e intuitivas.',
                gradient: 'from-blue-500 to-purple-600'
              },
              {
                icon: Eye,
                title: 'Nossa Visão',
                description: 'Ser a principal plataforma de automação Python + IA do Brasil, capacitando empresas a transformar processos complexos em fluxos simples.',
                gradient: 'from-purple-500 to-pink-600'
              },
              {
                icon: Heart,
                title: 'Nossos Valores',
                description: 'Inovação, simplicidade, acessibilidade e excelência técnica. Acreditamos que tecnologia avançada deve ser fácil de usar.',
                gradient: 'from-pink-500 to-red-600'
              }
            ].map((value, index) => (
              <div key={index} className="card-feature text-center">
                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${value.gradient} mb-6`}>
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company History */}
      <section className="py-20 bg-surface">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-section mb-6">Nossa História em Números</h2>
            <p className="text-xl text-muted-foreground">
              Experiência comprovada em sistemas empresariais
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Users,
                number: '1000+',
                label: 'Empresas Atendidas',
                description: 'Ao longo de nossa trajetória'
              },
              {
                icon: Clock,
                number: '10+',
                label: 'Anos de Experiência',
                description: 'Em desenvolvimento de sistemas'
              },
              {
                icon: Award,
                number: '24/7',
                label: 'Suporte Técnico',
                description: 'Comprometidos com seus resultados'
              }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="bg-gradient-primary text-white p-4 rounded-2xl w-fit mx-auto mb-4">
                  <stat.icon className="w-8 h-8" />
                </div>
                <div className="text-4xl font-bold text-foreground mb-2">{stat.number}</div>
                <div className="text-xl font-semibold text-foreground mb-2">{stat.label}</div>
                <p className="text-muted-foreground">{stat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Innovation Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-section mb-6">Por Que Criamos o FluxFlow?</h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  Após anos desenvolvendo sistemas empresariais complexos, percebemos que a automação 
                  ainda era muito difícil para a maioria das empresas. Ferramentas existentes eram 
                  caras, limitadas ou exigiam conhecimento técnico avançado.
                </p>
                <p>
                  Decidimos criar uma plataforma que combinasse a flexibilidade total do Python 
                  com a simplicidade de uma interface visual, potencializada por Inteligência Artificial 
                  que escreve código automaticamente.
                </p>
                <p>
                  FluxFlow representa nossa visão de futuro: automação inteligente e acessível, 
                  onde qualquer pessoa pode criar soluções poderosas sem barreiras técnicas ou financeiras.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {[
                {
                  icon: BarChart3,
                  title: 'Experiência Técnica',
                  description: 'Décadas de conhecimento em sistemas empresariais'
                },
                {
                  icon: Users,
                  title: 'Foco no Usuário',
                  description: 'Sempre priorizamos simplicidade e usabilidade'
                },
                {
                  icon: Building2,
                  title: 'Visão Empresarial',
                  description: 'Entendemos as necessidades reais das empresas'
                },
                {
                  icon: Heart,
                  title: 'Paixão por Inovação',
                  description: 'Sempre buscamos tecnologias que fazem a diferença'
                }
              ].map((item, index) => (
                <div key={index} className="card-feature text-center p-6">
                  <div className="bg-gradient-primary text-white p-3 rounded-xl w-fit mx-auto mb-3">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-surface">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-section mb-6">Nossa Equipe</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Profissionais apaixonados por tecnologia e comprometidos em entregar 
              a melhor experiência em automação Python + IA
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="card-feature text-center">
              <div className="bg-gradient-primary text-white p-6 rounded-2xl w-fit mx-auto mb-6">
                <Users className="w-12 h-12" />
              </div>
              <h3 className="text-2xl font-semibold text-foreground mb-4">
                Equipe Brasileira Dedicada
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Nossa equipe é 100% brasileira, com profundo conhecimento do mercado nacional 
                e comprometimento em oferecer suporte de qualidade em português. Combinamos 
                experiência técnica sólida com paixão por inovação e foco total no sucesso 
                de nossos usuários.
              </p>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary mb-1">100%</div>
                  <div className="text-sm text-muted-foreground">Time Brasileiro</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary mb-1">24/7</div>
                  <div className="text-sm text-muted-foreground">Suporte Discord</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary mb-1">PT</div>
                  <div className="text-sm text-muted-foreground">Suporte Nativo</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Vamos Conversar?
            </h2>
            <p className="text-xl text-blue-100">
              Entre em contato conosco para saber mais sobre nossa empresa 
              e como podemos ajudar seu negócio
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://discord.gg/p4tsJKKagD"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20"
              >
                Falar no Discord
              </a>
              <a
                href="mailto:contato@fluxflow.com.br"
                className="btn-hero"
              >
                Enviar Email
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Empresa;