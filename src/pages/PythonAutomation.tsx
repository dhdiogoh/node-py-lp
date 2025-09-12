import { Target, Code, Zap, ArrowRight, CheckCircle, Monitor, Bug, Rocket } from 'lucide-react';
import { config } from '@/config/environment';

const PythonAutomation = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-hero overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center overflow-hidden">
            {/* Left Content */}
            <div className="space-y-4 sm:space-y-6 lg:space-y-8 animate-fade-in text-center lg:text-left order-2 lg:order-1">
              {/* Status Badge */}
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-3 sm:px-4 py-2 w-fit mx-auto lg:mx-0">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse-glow"></div>
                <span className="text-white text-xs sm:text-sm font-medium">Debugging Mode Active</span>
              </div>

              {/* Main Title */}
              <div className="space-y-3 sm:space-y-4 lg:space-y-6">
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight font-mono">
                  Debug Your{' '}
                  <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                    Automations
                  </span>{' '}
                  Like a{' '}
                  <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    Pro
                  </span>
                </h1>
                <p className="text-sm sm:text-base lg:text-lg xl:text-xl text-blue-100 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                  See exactly what's happening in your n8n and Zapier workflows. Real-time debugging, 
                  smart monitoring, and performance optimization built for modern automation developers.
                </p>
              </div>

              {/* Features Pills */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-2 sm:gap-3">
                {[
                  { icon: Bug, text: 'Live Debugging' },
                  { icon: Monitor, text: 'Smart Monitoring' },
                  { icon: Rocket, text: 'Performance Boost' }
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
                  className="btn-hero btn-cta inline-flex items-center justify-center space-x-2 sm:space-x-3 text-sm sm:text-base lg:text-lg group px-4 sm:px-6 lg:px-8 py-3 sm:py-4 w-full sm:w-auto font-mono"
                >
                  <span>Start Debugging</span>
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

            {/* Right Content - Debug Console */}
            <div className="animate-slide-up order-1 lg:order-2 w-full max-w-full overflow-hidden">
              <div className="bg-slate-900 rounded-2xl border border-slate-700 p-6 shadow-2xl">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  </div>
                  <span className="text-slate-400 text-sm font-mono">NodePY Debug Console</span>
                </div>
                
                <div className="font-mono text-sm">
                  <div className="text-green-400 mb-4">🚀 Automation Workflow Debug Session</div>
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                      <span className="text-green-300">Step 1: Webhook received</span>
                      <span className="text-slate-400">0.1s</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                      <span className="text-blue-300">Step 2: Data validation</span>
                      <span className="text-slate-400">0.05s</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
                      <span className="text-yellow-300">Step 3: Processing...</span>
                    </div>
                    <div className="ml-4 text-slate-400">
                      <div>📊 Breakpoint triggered</div>
                      <div className="ml-2 text-blue-300">Variables:</div>
                      <div className="ml-4 text-slate-300">→ user_id: 12345</div>
                      <div className="ml-4 text-slate-300">→ status: "active"</div>
                      <div className="ml-4 text-slate-300">→ data: {"{"}"email": "user@example.com"{"}"}</div>
                    </div>
                    <div className="flex items-center space-x-2 mt-3">
                      <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                      <span className="text-purple-300">💡 Optimization suggestion:</span>
                    </div>
                    <div className="ml-4 text-slate-400 text-xs">
                      Cache this API call to improve performance by 40%
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Debug Features */}
      <section className="py-12 sm:py-16 lg:py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 font-mono">
              Professional Debugging Tools
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Everything you need to understand, debug, and optimize your automation workflows
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {[
              {
                icon: Bug,
                title: 'Real-time Debugging',
                description: 'Set breakpoints, inspect variables, and watch your automation execute step by step',
                features: ['Interactive breakpoints', 'Variable inspection', 'Step-by-step execution', 'Error catching']
              },
              {
                icon: Monitor,
                title: 'Smart Monitoring',
                description: 'Track performance, success rates, and resource usage across all your workflows',
                features: ['Performance metrics', 'Success rate tracking', 'Resource monitoring', 'Alert system']
              },
              {
                icon: Rocket,
                title: 'Auto Optimization',
                description: 'Get AI-powered suggestions to make your automations faster and more reliable',
                features: ['Performance analysis', 'Bottleneck detection', 'Code suggestions', 'Best practices']
              }
            ].map((feature, index) => (
              <div key={index} className="bg-card border border-border rounded-xl p-6">
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-4 rounded-2xl w-16 h-16 flex items-center justify-center mb-6">
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3 font-mono">{feature.title}</h3>
                <p className="text-muted-foreground mb-4">{feature.description}</p>
                <ul className="space-y-2">
                  {feature.features.map((item, idx) => (
                    <li key={idx} className="flex items-center space-x-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                      <span className="text-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integration Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-mono">
              Works with Your Favorite Tools
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              NodePY integrates seamlessly with n8n, Zapier, Make, and more
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                name: 'n8n',
                description: 'Direct HTTP Request integration',
                color: 'from-red-500 to-pink-600'
              },
              {
                name: 'Zapier',
                description: 'Webhook triggers and actions',
                color: 'from-orange-500 to-yellow-600'
              },
              {
                name: 'Make',
                description: 'HTTP modules support',
                color: 'from-purple-500 to-indigo-600'
              },
              {
                name: 'Custom APIs',
                description: 'REST and GraphQL endpoints',
                color: 'from-blue-500 to-teal-600'
              }
            ].map((integration, index) => (
              <div key={index} className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6 text-center">
                <div className={`bg-gradient-to-r ${integration.color} text-white p-4 rounded-2xl w-16 h-16 flex items-center justify-center mx-auto mb-4`}>
                  <Code className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2 font-mono">{integration.name}</h3>
                <p className="text-sm text-blue-100">{integration.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-12 sm:py-16 lg:py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 font-mono">
              Real-World Debugging Scenarios
            </h2>
            <p className="text-xl text-muted-foreground">
              See how NodePY helps in common automation challenges
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Webhook Not Firing',
                problem: 'Your n8n workflow isn\'t receiving webhooks',
                solution: 'Use NodePY\'s real-time monitoring to see exactly what data is being received and why triggers might be failing',
                icon: Target
              },
              {
                title: 'Data Transformation Issues',
                problem: 'Complex data processing is breaking your workflow',
                solution: 'Set breakpoints to inspect data at each step and identify exactly where transformations are failing',
                icon: Code
              },
              {
                title: 'Performance Problems',
                problem: 'Your automation is too slow or timing out',
                solution: 'Analyze execution times, identify bottlenecks, and get optimization suggestions to improve performance',
                icon: Zap
              }
            ].map((scenario, index) => (
              <div key={index} className="bg-card border border-border rounded-xl p-6">
                <div className="bg-gradient-to-r from-red-500 to-orange-600 text-white p-3 rounded-xl w-12 h-12 flex items-center justify-center mb-4">
                  <scenario.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-3 font-mono">{scenario.title}</h3>
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-red-600 mb-1">Problem:</h4>
                  <p className="text-sm text-muted-foreground">{scenario.problem}</p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-green-600 mb-1">Solution:</h4>
                  <p className="text-sm text-foreground">{scenario.solution}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 sm:py-20 bg-gradient-hero">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight font-mono">
              Ready to Debug Like a Pro?
            </h2>
            <p className="text-xl text-blue-100">
              Stop guessing what's wrong with your automations. Start debugging with confidence.
            </p>
            <a
              href={config.AUTH.REGISTER}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-3 bg-white text-primary font-semibold px-8 py-4 rounded-xl text-lg hover:scale-105 transition-all duration-300 font-mono"
            >
              <span>Start Free Debugging</span>
              <ArrowRight className="w-5 h-5" />
            </a>
            <div className="text-sm text-blue-200 font-mono">
              250 free executions/month • No credit card required
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default PythonAutomation;