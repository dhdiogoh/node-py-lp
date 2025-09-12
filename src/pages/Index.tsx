import { useEffect, useRef } from 'react';
import { ArrowRight, Code, Zap, BarChart3, Smartphone, Link as LinkIcon, Rocket, Target, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import InteractiveIDE from '@/components/InteractiveIDE';
import ComparisonTable from '@/components/ComparisonTable';
import { config } from '@/config/environment';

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
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight font-mono">
                  Your{' '}
                  <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                    Copilot
                  </span>{' '}
                  for{' '}
                  <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    n8n & Zapier
                  </span>{' '}
                  Automations
                </h1>
                <p className="text-sm sm:text-base lg:text-lg xl:text-xl text-blue-100 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                  Debug faster, build smarter, and run automations with confidence.
                </p>
              </div>

              {/* Features Pills */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-2 sm:gap-3">
                {[
                  { icon: Rocket, text: 'Real-time Debug' },
                  { icon: Target, text: 'Smart Monitoring' },
                  { icon: Zap, text: 'Auto Optimization' }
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
                  href={config.AUTH.REGISTER}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-hero btn-cta inline-flex items-center justify-center space-x-2 sm:space-x-3 text-sm sm:text-base lg:text-lg group px-4 sm:px-6 lg:px-8 py-3 sm:py-4 w-full sm:w-auto"
                >
                  <span>Start Free</span>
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

      {/* Benefits Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16 animate-fade-in">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-3 sm:mb-4 lg:mb-6 font-mono">
              Why Developers Choose NodePY
            </h2>
            <p className="text-sm sm:text-base lg:text-xl text-muted-foreground max-w-3xl mx-auto px-2">
              Built specifically for developers who want to ship automations faster and with confidence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {[
              {
                icon: Rocket,
                title: 'Boost Productivity',
                description: 'Ship automations in less time with intelligent debugging and smart suggestions.',
                gradient: 'from-blue-500 to-purple-600'
              },
              {
                icon: Target,
                title: 'Reliability',
                description: 'Fewer errors, smoother workflows. Built-in monitoring catches issues before they break.',
                gradient: 'from-purple-500 to-pink-600'
              },
              {
                icon: LinkIcon,
                title: 'Native Integration',
                description: 'Built to work seamlessly with n8n & Zapier. No complex setup, just connect and go.',
                gradient: 'from-pink-500 to-red-600'
              },
              {
                icon: Code,
                title: 'Developer-Friendly',
                description: 'IDE that thinks with you. Intelligent autocomplete, error detection, and optimization hints.',
                gradient: 'from-red-500 to-orange-600'
              }
            ].map((benefit, index) => (
              <div
                key={index}
                className="card-feature group animate-fade-in p-4 sm:p-6 text-center"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`inline-flex p-3 sm:p-4 rounded-xl bg-gradient-to-r ${benefit.gradient} mb-4 sm:mb-6 mx-auto`}>
                  <benefit.icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                </div>
                <h3 className="text-base sm:text-lg lg:text-xl font-semibold text-foreground mb-2 sm:mb-3 font-mono">{benefit.title}</h3>
                <p className="text-xs sm:text-sm lg:text-base text-muted-foreground leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Features Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16 animate-fade-in">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-3 sm:mb-4 lg:mb-6 font-mono">
              Built for Modern Automation
            </h2>
            <p className="text-sm sm:text-base lg:text-xl text-blue-100 max-w-3xl mx-auto px-2">
              Professional tools that help you debug, monitor, and optimize your workflows like never before
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-12">
            {/* Debug em tempo real */}
            <div className="text-center animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <div className="bg-gradient-to-br from-blue-600 to-purple-700 rounded-2xl p-6 mb-6 mx-auto w-fit">
                <Code className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4 font-mono">Real-time Debug</h3>
              <p className="text-blue-100 text-sm leading-relaxed mb-6">
                Watch your code execute step by step. Catch errors instantly with intelligent breakpoints and variable inspection.
              </p>
              <div className="bg-slate-800 rounded-xl p-4 border border-slate-700">
                <div className="text-left font-mono text-sm text-green-400">
                  <div className="text-slate-400"># Live debugging session</div>
                  <div className="mt-2">✅ Step 1: Data fetch - 0.2s</div>
                  <div>⚡ Step 2: Processing - 0.1s</div>
                  <div>🔍 Breakpoint: Line 15</div>
                  <div className="text-red-400">❌ Error detected: Invalid JSON</div>
                </div>
              </div>
            </div>

            {/* Monitoramento inteligente */}
            <div className="text-center animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="bg-gradient-to-br from-green-600 to-teal-700 rounded-2xl p-6 mb-6 mx-auto w-fit">
                <BarChart3 className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4 font-mono">Smart Monitoring</h3>
              <p className="text-blue-100 text-sm leading-relaxed mb-6">
                Get detailed insights into your automation performance. Track execution times, success rates, and resource usage.
              </p>
              <div className="bg-slate-800 rounded-xl p-4 border border-slate-700">
                <div className="text-left font-mono text-xs">
                  <div className="flex justify-between text-blue-300">
                    <span>Success Rate</span>
                    <span>99.2%</span>
                  </div>
                  <div className="flex justify-between text-green-300 mt-1">
                    <span>Avg Response</span>
                    <span>0.3s</span>
                  </div>
                  <div className="flex justify-between text-yellow-300 mt-1">
                    <span>Daily Executions</span>
                    <span>1,247</span>
                  </div>
                  <div className="mt-2 w-full bg-slate-700 rounded-full h-2">
                    <div className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full" style={{width: '99.2%'}}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sugestões automáticas */}
            <div className="text-center animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <div className="bg-gradient-to-br from-purple-600 to-pink-700 rounded-2xl p-6 mb-6 mx-auto w-fit">
                <Zap className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4 font-mono">Auto Optimization</h3>
              <p className="text-blue-100 text-sm leading-relaxed mb-6">
                NodePY analyzes your workflow patterns and suggests performance improvements and code optimizations.
              </p>
              <div className="bg-slate-800 rounded-xl p-4 border border-slate-700">
                <div className="text-left font-mono text-xs">
                  <div className="text-yellow-400">💡 Optimization Tips:</div>
                  <div className="text-blue-300 mt-2">→ Cache API responses</div>
                  <div className="text-blue-300">→ Use batch processing</div>
                  <div className="text-blue-300">→ Async execution ready</div>
                  <div className="text-green-400 mt-2">⚡ Potential speedup: 40%</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16 animate-fade-in">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-3 sm:mb-4 lg:mb-6 font-mono">
              Perfect for Your Team
            </h2>
            <p className="text-sm sm:text-base lg:text-xl text-muted-foreground max-w-3xl mx-auto px-2">
              Whether you're scaling operations or building your first automation, NodePY adapts to your needs
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-12">
            {/* Agências */}
            <div className="card-feature text-center p-6 sm:p-8 animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-4 mb-6 mx-auto w-fit">
                <Users className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4 font-mono">Agencies</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                Scale automations for multiple clients with confidence. Debug faster, deploy reliably, and manage everything from one dashboard.
              </p>
              <div className="space-y-3 text-left">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-sm text-foreground">Multi-client project management</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span className="text-sm text-foreground">White-label deployment options</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                  <span className="text-sm text-foreground">Team collaboration features</span>
                </div>
              </div>
            </div>

            {/* Startups */}
            <div className="card-feature text-center p-6 sm:p-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="bg-gradient-to-br from-green-500 to-teal-600 rounded-2xl p-4 mb-6 mx-auto w-fit">
                <Rocket className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4 font-mono">Startups</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                Small teams that need predictable costs and maximum productivity. Ship faster with fewer resources and zero surprises.
              </p>
              <div className="space-y-3 text-left">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-foreground">Predictable fixed pricing</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                  <span className="text-sm text-foreground">Rapid prototyping tools</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                  <span className="text-sm text-foreground">Scale without complexity</span>
                </div>
              </div>
            </div>

            {/* Devs independentes */}
            <div className="card-feature text-center p-6 sm:p-8 animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl p-4 mb-6 mx-auto w-fit">
                <Code className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4 font-mono">Independent Developers</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                Build with confidence knowing your workflows won't break the bank. Focus on creating value, not managing costs.
              </p>
              <div className="space-y-3 text-left">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  <span className="text-sm text-foreground">No cost per step anxiety</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  <span className="text-sm text-foreground">Professional debugging tools</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                  <span className="text-sm text-foreground">Community support</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <ComparisonTable />

      {/* Pricing Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-3 sm:mb-4 lg:mb-6 font-mono">
              Simple, Predictable Pricing
            </h2>
            <p className="text-sm sm:text-base lg:text-xl text-muted-foreground max-w-2xl mx-auto px-2">
              No surprises. No per-step charges. Just straightforward pricing that scales with you.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Free Plan */}
            <div className="card-feature text-center relative overflow-hidden p-6 lg:p-8 border-2 border-dashed border-muted-foreground/20">
              <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-green-500 to-teal-600 text-white px-4 py-2 rounded-full mb-6">
                <Zap className="w-4 h-4" />
                <span className="font-semibold font-mono">Free Plan</span>
              </div>
              
              <div className="mb-6">
                <div className="text-4xl lg:text-5xl font-bold text-foreground mb-2 font-mono">$0</div>
                <div className="text-muted-foreground">Up to 250 executions/month</div>
              </div>

              <div className="space-y-3 mb-8 text-left">
                {[
                  'Real-time debugging tools',
                  'Smart monitoring dashboard',
                  'n8n & Zapier integrations',
                  'Code templates library',
                  'Community support',
                  'No per-step charges'
                ].map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                    <span className="text-sm text-foreground">{feature}</span>
                  </div>
                ))}
              </div>

              <a
                href={config.AUTH.REGISTER}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-hero btn-cta w-full justify-center font-mono py-3"
              >
                Start Free
              </a>
            </div>

            {/* Pro Plan */}
            <div className="card-feature text-center relative overflow-hidden p-6 lg:p-8 border-2 border-primary/50 bg-gradient-to-br from-primary/5 to-accent/5">
              <div className="absolute top-4 right-4 bg-gradient-primary text-white text-xs font-bold px-3 py-1 rounded-full">
                RECOMMENDED
              </div>
              
              <div className="inline-flex items-center space-x-2 bg-gradient-primary text-white px-4 py-2 rounded-full mb-6">
                <Rocket className="w-4 h-4" />
                <span className="font-semibold font-mono">Pro Plan</span>
              </div>
              
              <div className="mb-6">
                <div className="text-4xl lg:text-5xl font-bold text-foreground mb-2 font-mono">$24</div>
                <div className="text-muted-foreground">Fixed monthly price</div>
                <div className="text-sm text-primary font-medium mt-1">Unlimited executions above 250/month</div>
              </div>

              <div className="space-y-3 mb-8 text-left">
                {[
                  'Everything in Free plan',
                  'Unlimited executions',
                  'Priority support',
                  'Advanced analytics',
                  'Team collaboration',
                  'Custom integrations',
                  'SLA guarantee'
                ].map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-4 h-4 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                    <span className="text-sm text-foreground">{feature}</span>
                  </div>
                ))}
              </div>

              <a
                href={config.AUTH.REGISTER}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-hero btn-cta w-full justify-center font-mono py-3"
              >
                Coming Soon
              </a>
            </div>
          </div>

          {/* Pricing Benefits */}
          <div className="mt-16 max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 border border-blue-500/20 rounded-2xl p-8 text-center">
              <h3 className="text-2xl font-bold text-foreground mb-4 font-mono">Why Our Pricing is Different</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                <div>
                  <div className="text-3xl mb-2">📊</div>
                  <h4 className="font-semibold text-foreground mb-2">No Step Counting</h4>
                  <p className="text-muted-foreground">Build complex workflows without worrying about every single action.</p>
                </div>
                <div>
                  <div className="text-3xl mb-2">💰</div>
                  <h4 className="font-semibold text-foreground mb-2">Predictable Costs</h4>
                  <p className="text-muted-foreground">Know exactly what you'll pay, regardless of workflow complexity.</p>
                </div>
                <div>
                  <div className="text-3xl mb-2">⚡</div>
                  <h4 className="font-semibold text-foreground mb-2">Scale Confidently</h4>
                  <p className="text-muted-foreground">Grow your automations without exponential cost increases.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-surface">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-6 font-mono">
              Trusted by Developers Worldwide
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join hundreds of developers who are already building better automations with NodePY
            </p>
          </div>

          {/* Client Logos Placeholder */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 opacity-60">
            <div className="flex items-center justify-center h-16 bg-muted rounded-lg">
              <span className="font-mono text-muted-foreground">Client Logo</span>
            </div>
            <div className="flex items-center justify-center h-16 bg-muted rounded-lg">
              <span className="font-mono text-muted-foreground">Client Logo</span>
            </div>
            <div className="flex items-center justify-center h-16 bg-muted rounded-lg">
              <span className="font-mono text-muted-foreground">Client Logo</span>
            </div>
            <div className="flex items-center justify-center h-16 bg-muted rounded-lg">
              <span className="font-mono text-muted-foreground">Client Logo</span>
            </div>
          </div>

          {/* Testimonials */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="bg-card border border-border rounded-xl p-6">
              <div className="mb-4">
                <div className="flex text-yellow-400 mb-2">
                  {'⭐'.repeat(5)}
                </div>
                <p className="text-foreground text-sm leading-relaxed italic">
                  "NodePY's per-execution pricing saved us thousands. We can build complex workflows without worrying about step counts."
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">JD</span>
                </div>
                <div>
                  <div className="font-semibold text-foreground text-sm">John Developer</div>
                  <div className="text-muted-foreground text-xs">Lead Engineer, TechCorp</div>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-6">
              <div className="mb-4">
                <div className="flex text-yellow-400 mb-2">
                  {'⭐'.repeat(5)}
                </div>
                <p className="text-foreground text-sm leading-relaxed italic">
                  "The debugging tools are game-changers. I can finally see what's happening in my automations in real-time."
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-teal-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">SM</span>
                </div>
                <div>
                  <div className="font-semibold text-foreground text-sm">Sarah Manager</div>
                  <div className="text-muted-foreground text-xs">Automation Lead, StartupXYZ</div>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-6">
              <div className="mb-4">
                <div className="flex text-yellow-400 mb-2">
                  {'⭐'.repeat(5)}
                </div>
                <p className="text-foreground text-sm leading-relaxed italic">
                  "Perfect for agencies. We can deploy client workflows without unpredictable costs. Our clients love the reliability."
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">MK</span>
                </div>
                <div>
                  <div className="font-semibold text-foreground text-sm">Mike Consultant</div>
                  <div className="text-muted-foreground text-xs">Founder, AutoAgency</div>
                </div>
              </div>
            </div>
          </div>

          {/* Community Links */}
          <div className="mt-12 text-center">
            <div className="inline-flex items-center space-x-6">
              <a href="#" className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors">
                <span>📚</span>
                <span className="font-mono text-sm">Documentation</span>
              </a>
              <a href="#" className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors">
                <span>📝</span>
                <span className="font-mono text-sm">Blog</span>
              </a>
              <a href="#" className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors">
                <span>💬</span>
                <span className="font-mono text-sm">Community</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 sm:py-20 bg-gradient-hero">
        <div className="container mx-auto px-4 sm:px-6 text-center">
          <div className="max-w-3xl mx-auto space-y-6 sm:space-y-8">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight font-mono">
              Build Automations with Confidence
            </h2>
            <p className="text-base sm:text-xl text-blue-100">
              Start building workflows without worrying about per-step costs. Debug faster, ship smarter, scale confidently.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
              <a
                href={config.AUTH.REGISTER}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-hero btn-cta text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 font-mono"
              >
                Start Free
              </a>
            </div>
            <div className="text-sm text-blue-200 font-mono">
              250 free executions/month • No credit card required
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Index;