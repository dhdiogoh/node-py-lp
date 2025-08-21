import { useEffect, useRef } from 'react';
import { ArrowRight, Code, Zap, BarChart3, Smartphone, Link as LinkIcon, Bot, Rocket, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
import InteractiveIDE from '@/components/InteractiveIDE';
import ComparisonTable from '@/components/ComparisonTable';

const Index = () => {
  const particlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Create floating particles
    const createParticle = () => {
      const particle = document.createElement('div');
      particle.className = 'particle absolute w-2 h-2 rounded-full animate-float';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDelay = Math.random() * 6 + 's';
      particle.style.animationDuration = (Math.random() * 3 + 3) + 's';
      return particle;
    };

    if (particlesRef.current) {
      // Add particles
      for (let i = 0; i < 20; i++) {
        particlesRef.current.appendChild(createParticle());
      }
    }
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen bg-gradient-hero overflow-hidden">
        {/* Particles Background */}
        <div ref={particlesRef} className="particles absolute inset-0"></div>
        
        {/* Content */}
        <div className="relative container mx-auto px-4 sm:px-6 py-16 sm:py-20">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[70vh] sm:min-h-[80vh]">
            {/* Left Content */}
            <div className="space-y-6 sm:space-y-8 animate-fade-in text-center lg:text-left">
              {/* Status Badge */}
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-3 sm:px-4 py-2 w-fit mx-auto lg:mx-0">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse-glow"></div>
                <span className="text-white text-xs sm:text-sm font-medium">IA FluxFlow Online</span>
              </div>

              {/* Main Title */}
              <div className="space-y-4 sm:space-y-6">
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                  Crie Automações{' '}
                  <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                    IA
                  </span>{' '}
                  com Python{' '}
                  <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    Visualmente
                  </span>
                </h1>
                <p className="text-base sm:text-lg lg:text-xl text-blue-100 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                  FluxFlow combina o poder do Python com Inteligência Artificial para criar 
                  automações que pensam, aprendem e evoluem. A IA escreve código, otimiza 
                  processos e integra qualquer sistema automaticamente.
                </p>
              </div>

              {/* Features Pills */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-2 sm:gap-3">
                {[
                  { icon: Bot, text: 'IA Gera Código' },
                  { icon: Rocket, text: 'Deploy Automático' },
                  { icon: Target, text: 'Otimização Contínua' }
                ].map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg px-3 sm:px-4 py-2"
                  >
                    <feature.icon className="w-3 h-3 sm:w-4 sm:h-4 text-cyan-400" />
                    <span className="text-white text-xs sm:text-sm font-medium">{feature.text}</span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <a
                  href="https://app.fluxflow.com.br/auth/cadastro"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-hero inline-flex items-center justify-center space-x-3 text-base sm:text-lg animate-pulse-glow group px-6 sm:px-8 py-3 sm:py-4"
                >
                  <span>Começar com IA Gratuita</span>
                  <span className="animate-bounce-gentle">🔥</span>
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

            {/* Right Content - Interactive IDE */}
            <div className="animate-slide-up order-first lg:order-last">
              <InteractiveIDE />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 sm:py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 sm:mb-16 animate-fade-in">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 sm:mb-6">Recursos Poderosos</h2>
            <p className="text-base sm:text-xl text-muted-foreground max-w-2xl mx-auto">
              Descubra como o FluxFlow pode revolucionar sua forma de trabalhar
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                icon: Code,
                title: 'Fluxos Python + IA',
                description: 'Crie e publique automações usando Python com assistência de IA. Integre qualquer API, processe dados e execute código personalizado.',
                gradient: 'from-blue-500 to-purple-600'
              },
              {
                icon: Rocket,
                title: 'Publique e Compartilhe',
                description: 'Publique seus fluxos como APIs, webhooks ou serviços. Compartilhe automações com sua equipe e integre com qualquer sistema.',
                gradient: 'from-purple-500 to-pink-600'
              },
              {
                icon: BarChart3,
                title: 'Analytics em Tempo Real',
                description: 'Tome decisões baseadas em dados com relatórios e métricas em tempo real.',
                gradient: 'from-pink-500 to-red-600'
              },
              {
                icon: Smartphone,
                title: 'Acesso Mobile',
                description: 'Trabalhe de qualquer lugar com nosso app mobile nativo e responsivo.',
                gradient: 'from-red-500 to-orange-600'
              },
              {
                icon: LinkIcon,
                title: 'Integre Qualquer Solução',
                description: 'Conecte-se com APIs, bancos de dados, planilhas, emails e qualquer sistema. A IA ajuda a criar as integrações automaticamente.',
                gradient: 'from-orange-500 to-yellow-600'
              },
              {
                icon: Zap,
                title: 'Automação Inteligente',
                description: 'Nossa IA aprende com seus padrões e otimiza automaticamente os fluxos para máxima eficiência.',
                gradient: 'from-yellow-500 to-green-600'
              }
            ].map((feature, index) => (
              <div
                key={index}
                className="card-feature group animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${feature.gradient} mb-4`}>
                  <feature.icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <ComparisonTable />

      {/* Pricing Section */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-primary/5 to-accent/5">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 sm:mb-6">Acesso Gratuito</h2>
            <p className="text-base sm:text-xl text-muted-foreground max-w-2xl mx-auto">
              Aproveite todos os recursos do FluxFlow gratuitamente durante nossa fase inicial
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <div className="card-feature text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-primary opacity-5"></div>
              <div className="relative">
                <div className="inline-flex items-center space-x-2 bg-gradient-primary text-white px-4 py-2 rounded-full mb-6">
                  <Zap className="w-4 h-4" />
                  <span className="font-semibold">FluxFlow Free</span>
                </div>
                
                <div className="mb-6">
                  <div className="text-4xl sm:text-5xl font-bold text-foreground mb-2">R$ 0</div>
                  <div className="text-muted-foreground">para sempre</div>
                </div>

                <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8 text-left">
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
                      <div className="w-4 h-4 sm:w-5 sm:h-5 bg-success rounded-full flex items-center justify-center flex-shrink-0">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                      <span className="text-sm sm:text-base text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                <a
                  href="https://app.fluxflow.com.br/auth/cadastro"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-hero w-full justify-center mb-4 text-sm sm:text-base"
                >
                  Começar Gratuitamente
                </a>
                
                <p className="text-xs sm:text-sm text-muted-foreground">
                  🎉 Sem cartão de crédito necessário
                </p>
              </div>
            </div>

            <div className="mt-6 sm:mt-8 p-4 sm:p-6 bg-card rounded-xl border border-border">
              <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                Estamos em fase de desenvolvimento e queremos que você experimente todos os recursos 
                do FluxFlow sem qualquer custo. Sua experiência e feedback são fundamentais para 
                aperfeiçoarmos a plataforma.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 sm:py-20 bg-gradient-hero">
        <div className="container mx-auto px-4 sm:px-6 text-center">
          <div className="max-w-3xl mx-auto space-y-6 sm:space-y-8">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
              Pronto para Revolucionar suas Automações?
            </h2>
            <p className="text-base sm:text-xl text-blue-100">
              Junte-se a milhares de desenvolvedores que já descobriram o poder do Python + IA visual
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://app.fluxflow.com.br/auth/cadastro"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-hero text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4"
              >
                Começar Agora - É Grátis
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Index;