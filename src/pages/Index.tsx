import { useEffect, useRef } from 'react';
import { ArrowRight, Code, Zap, BarChart3, Smartphone, Link as LinkIcon, Rocket, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import InteractiveIDE from '@/components/InteractiveIDE';
import ComparisonTable from '@/components/ComparisonTable';

const Index = () => {
  const particlesRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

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
      <section className="relative min-h-screen bg-gradient-hero overflow-hidden overflow-x-prevent">
        {/* Particles Background */}
        <div ref={particlesRef} className="particles absolute inset-0"></div>
        
        {/* Content */}
        <div className="relative container mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center min-h-[calc(100vh-6rem)] sm:min-h-[calc(100vh-8rem)] overflow-hidden">
            {/* Left Content */}
            <div className="space-y-4 sm:space-y-6 lg:space-y-8 animate-fade-in text-center lg:text-left order-2 lg:order-1 w-full max-w-full">
              {/* Status Badge */}
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-3 sm:px-4 py-2 w-fit mx-auto lg:mx-0">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse-glow"></div>
                <span className="text-white text-xs sm:text-sm font-medium">NodePY Online</span>
              </div>

              {/* Main Title */}
              <div className="space-y-3 sm:space-y-4 lg:space-y-6">
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight">
                  {t('hero.title.1')}{' '}
                  <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                    {t('hero.title.2')}
                  </span>{' '}
                  {t('hero.title.3')}{' '}
                  <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    {t('hero.title.4')}
                  </span>
                </h1>
                <p className="text-sm sm:text-base lg:text-lg xl:text-xl text-blue-100 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                  {t('hero.subtitle')}
                </p>
              </div>

              {/* Features Pills */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-2 sm:gap-3">
                {[
                  { icon: Rocket, text: t('hero.pill.2') },
                  { icon: Target, text: t('hero.pill.3') }
                ].map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-1 sm:space-x-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg px-2 sm:px-3 lg:px-4 py-2"
                  >
                    <feature.icon className="w-3 h-3 sm:w-4 sm:h-4 text-cyan-400 flex-shrink-0" />
                    <span className="text-white text-xs sm:text-sm font-medium">{feature.text}</span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <div className="pt-2 sm:pt-4">
                <a
                  href="https://app.nodepy.com.br/auth/cadastro"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-hero btn-cta inline-flex items-center justify-center space-x-2 sm:space-x-3 text-sm sm:text-base lg:text-lg group px-4 sm:px-6 lg:px-8 py-3 sm:py-4 w-full sm:w-auto"
                >
                  <span>{t('hero.cta')}</span>
                  <span className="animate-bounce-gentle">🔥</span>
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

            {/* Right Content - Interactive IDE */}
            <div className="animate-slide-up order-1 lg:order-2 w-full max-w-full overflow-hidden">
              <div className="w-full max-w-full">
                <InteractiveIDE />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16 animate-fade-in">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-3 sm:mb-4 lg:mb-6">{t('features.title')}</h2>
            <p className="text-sm sm:text-base lg:text-xl text-muted-foreground max-w-3xl mx-auto px-2">
              {t('features.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {[
              {
                icon: Code,
                title: 'Complete Python IDE',
                description: 'Robust environment with +200 pre-installed libraries. Run pandas, requests, numpy and much more without configuration.',
                gradient: 'from-blue-500 to-purple-600'
              },
              {
                icon: Rocket,
                title: 'Instant Webhooks',
                description: 'Publish your code as ready endpoints to receive data from n8n, Make, Zapier via webhook.',
                gradient: 'from-purple-500 to-pink-600'
              },
              {
                icon: Code,
                title: 'Code Templates & Snippets',
                description: 'Access pre-built Python templates and snippets for common automation tasks and integrations.',
                gradient: 'from-pink-500 to-red-600'
              },
              {
                icon: LinkIcon,
                title: 'Perfect Integration',
                description: 'Connect easily with n8n via HTTP Request Node. Send data, process with Python, return results.',
                gradient: 'from-red-500 to-orange-600'
              },
              {
                icon: Zap,
                title: 'Superior Performance',
                description: 'While n8n runs basic Python, NodePY offers full power: data processing, ML, complex APIs.',
                gradient: 'from-orange-500 to-yellow-600'
              },
              {
                icon: BarChart3,
                title: 'Real Use Cases',
                description: 'Data analysis, PDF reports, image processing, machine learning - everything Python does best.',
                gradient: 'from-yellow-500 to-green-600'
              }
            ].map((feature, index) => (
              <div
                key={index}
                className="card-feature group animate-fade-in p-4 sm:p-6"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`inline-flex p-2 sm:p-3 rounded-xl bg-gradient-to-r ${feature.gradient} mb-3 sm:mb-4`}>
                  <feature.icon className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-white" />
                </div>
                <h3 className="text-base sm:text-lg lg:text-xl font-semibold text-foreground mb-2 sm:mb-3">{feature.title}</h3>
                <p className="text-xs sm:text-sm lg:text-base text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <ComparisonTable />

      {/* Pricing Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-r from-primary/5 to-accent/5">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-3 sm:mb-4 lg:mb-6">{t('pricing.title')}</h2>
            <p className="text-sm sm:text-base lg:text-xl text-muted-foreground max-w-2xl mx-auto px-2">
              {t('pricing.subtitle')}
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <div className="card-feature text-center relative overflow-hidden p-4 sm:p-6 lg:p-8">
              <div className="absolute inset-0 bg-gradient-primary opacity-5"></div>
              <div className="relative">
                <div className="inline-flex items-center space-x-2 bg-gradient-primary text-white px-3 sm:px-4 py-2 rounded-full mb-4 sm:mb-6">
                  <Zap className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span className="font-semibold text-sm sm:text-base">NodePY Free</span>
                </div>
                
                <div className="mb-4 sm:mb-6">
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-2">R$ 0</div>
                  <div className="text-sm sm:text-base text-muted-foreground">forever</div>
                </div>

                <div className="space-y-2 sm:space-y-3 lg:space-y-4 mb-4 sm:mb-6 lg:mb-8 text-left">
                  {[
                    'Robust Python IDE with +200 libraries',
                    'Instant webhooks for n8n/Make/Zapier',
                    'Pre-built code templates and snippets',
                    'Advanced data processing',
                    'Integration via HTTP Request Node',
                    'Always online and updated environment',
                    'Discord support',
                    'Unlimited and free execution'
                  ].map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2 sm:space-x-3">
                      <div className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5 bg-success rounded-full flex items-center justify-center flex-shrink-0">
                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full"></div>
                      </div>
                      <span className="text-xs sm:text-sm lg:text-base text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                <a
                  href="https://app.nodepy.com.br/auth/cadastro"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-hero btn-cta w-full justify-center mb-3 sm:mb-4 text-xs sm:text-sm lg:text-base py-3 sm:py-4"
                >
                  Start Free
                </a>
              </div>
            </div>

            <div className="mt-6 sm:mt-8 p-4 sm:p-6 bg-card rounded-xl border border-border">
              <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                We are in development phase and want you to experience all NodePY features 
                at no cost. Your experience and feedback are essential for us to improve 
                the platform.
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
              {t('cta.title')}
            </h2>
            <p className="text-base sm:text-xl text-blue-100">
              {t('cta.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
              <a
                href="https://app.nodepy.com.br/auth/cadastro"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-hero btn-cta text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4"
              >
                {t('cta.button')}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Index;