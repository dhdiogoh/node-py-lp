import { Code, Zap, Target, Users, BarChart3, Rocket, Bug, Monitor, Settings, Clock } from 'lucide-react';
import { config } from '@/config/environment';

const Features = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-hero text-white mb-6 font-mono">Your Automation Copilot</h1>
            <p className="text-xl text-blue-100 leading-relaxed">
              Debug faster, build smarter, and scale your n8n & Zapier automations with confidence. 
              Professional tools designed for modern automation developers.
            </p>
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            
            {/* Real-time Debugging */}
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
              <div className="order-2 lg:order-1">
                <div className="inline-flex items-center space-x-2 bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400 px-4 py-2 rounded-full mb-6">
                  <Bug className="w-4 h-4" />
                  <span className="font-medium text-sm font-mono">Debug Mode</span>
                </div>
                
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 font-mono">
                  Real-time Debugging
                </h2>
                
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  Watch your n8n and Zapier workflows execute step by step. Set breakpoints, inspect variables, 
                  and catch errors before they break your automations.
                </p>

                <div className="space-y-4">
                  {[
                    'Visual step-by-step execution',
                    'Interactive breakpoints',
                    'Variable inspection',
                    'Error catching and analysis',
                    'Performance bottleneck detection'
                  ].map((feature, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      <span className="text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="order-1 lg:order-2">
                <div className="bg-slate-900 rounded-2xl p-6 border border-slate-700">
                  <div className="text-green-400 font-mono text-sm">
                    <div className="text-slate-400 mb-2"># Live debugging session</div>
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                        <span>Step 1: Webhook received</span>
                        <span className="text-slate-400">0.1s</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
                        <span>Step 2: Processing data...</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                        <span className="text-red-400">🔍 Breakpoint: Line 15</span>
                      </div>
                      <div className="text-blue-300 ml-4">
                        <div>Variables:</div>
                        <div className="ml-2">→ user_data: {"{"}"id": 123{"}"}</div>
                        <div className="ml-2">→ status: "processing"</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Smart Monitoring */}
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
              <div>
                <div className="bg-slate-900 rounded-2xl p-6 border border-slate-700">
                  <div className="font-mono text-xs text-white">
                    <div className="text-blue-400 mb-4">📊 Automation Dashboard</div>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-slate-300">Success Rate</span>
                        <span className="text-green-400">99.2%</span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-2">
                        <div className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full" style={{width: '99.2%'}}></div>
                      </div>
                      <div className="grid grid-cols-2 gap-4 mt-4">
                        <div className="bg-slate-800 p-3 rounded">
                          <div className="text-yellow-400">Avg Response</div>
                          <div className="text-xl">0.3s</div>
                        </div>
                        <div className="bg-slate-800 p-3 rounded">
                          <div className="text-purple-400">Today's Runs</div>
                          <div className="text-xl">1,247</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="order-1 lg:order-2">
                <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400 px-4 py-2 rounded-full mb-6">
                  <Monitor className="w-4 h-4" />
                  <span className="font-medium text-sm font-mono">Monitoring</span>
                </div>
                
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 font-mono">
                  Smart Monitoring
                </h2>
                
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  Get deep insights into your automation performance. Track success rates, response times, 
                  and resource usage across all your workflows.
                </p>

                <div className="space-y-4">
                  {[
                    'Real-time performance metrics',
                    'Success rate tracking',
                    'Response time analysis',
                    'Resource usage monitoring',
                    'Alert system for failures'
                  ].map((feature, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Auto Optimization */}
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <div className="inline-flex items-center space-x-2 bg-purple-100 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400 px-4 py-2 rounded-full mb-6">
                  <Settings className="w-4 h-4" />
                  <span className="font-medium text-sm font-mono">Optimization</span>
                </div>
                
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 font-mono">
                  Auto Optimization
                </h2>
                
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  NodePY analyzes your workflow patterns and suggests performance improvements. 
                  Get recommendations to make your automations faster and more reliable.
                </p>

                <div className="space-y-4">
                  {[
                    'Performance analysis',
                    'Bottleneck identification',
                    'Code optimization suggestions',
                    'Resource usage optimization',
                    'Automated testing recommendations'
                  ].map((feature, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span className="text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="order-1 lg:order-2">
                <div className="bg-slate-900 rounded-2xl p-6 border border-slate-700">
                  <div className="text-left font-mono text-sm text-white">
                    <div className="text-yellow-400 mb-3">💡 Optimization Suggestions</div>
                    <div className="space-y-2 text-xs">
                      <div className="bg-slate-800 p-3 rounded">
                        <div className="text-blue-300">→ Cache API responses</div>
                        <div className="text-slate-400">Potential speedup: 40%</div>
                      </div>
                      <div className="bg-slate-800 p-3 rounded">
                        <div className="text-green-300">→ Use batch processing</div>
                        <div className="text-slate-400">Reduce API calls by 80%</div>
                      </div>
                      <div className="bg-slate-800 p-3 rounded">
                        <div className="text-purple-300">→ Enable async execution</div>
                        <div className="text-slate-400">Parallel processing ready</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Integration Features */}
      <section className="py-20 bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6 font-mono">
              Built for n8n & Zapier
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Native integration with your favorite automation platforms. No setup required.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Target,
                title: 'n8n Integration',
                description: 'Direct connection to n8n workflows via HTTP Request nodes'
              },
              {
                icon: Zap,
                title: 'Zapier Webhooks',
                description: 'Instant webhook endpoints for Zapier trigger and action steps'
              },
              {
                icon: Rocket,
                title: 'Make Compatible',
                description: 'Works seamlessly with Make.com (formerly Integromat) scenarios'
              },
              {
                icon: Clock,
                title: 'Real-time Sync',
                description: 'Live synchronization with your automation platforms'
              }
            ].map((feature, index) => (
              <div key={index} className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl p-6 text-center">
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-4 rounded-2xl w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-white mb-3 font-mono">{feature.title}</h3>
                <p className="text-sm text-blue-100">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Advantage */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-foreground mb-6 font-mono">
              The NodePY Advantage
            </h2>
            <p className="text-xl text-muted-foreground mb-12">
              One workflow = one execution. No matter how many steps.
            </p>

            <div className="bg-gradient-to-r from-green-900/20 to-blue-900/20 border border-green-400/30 rounded-2xl p-8">
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="text-4xl mb-4">📊</div>
                  <h3 className="text-xl font-bold text-foreground mb-2 font-mono">No Step Counting</h3>
                  <p className="text-muted-foreground">Build 5-step or 500-step workflows. Same price.</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl mb-4">💰</div>
                  <h3 className="text-xl font-bold text-foreground mb-2 font-mono">Predictable Costs</h3>
                  <p className="text-muted-foreground">Know exactly what you'll pay every month.</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl mb-4">⚡</div>
                  <h3 className="text-xl font-bold text-foreground mb-2 font-mono">Scale Confidently</h3>
                  <p className="text-muted-foreground">Add complexity without cost anxiety.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight font-mono">
              Ready to Debug Like a Pro?
            </h2>
            <p className="text-xl text-blue-100">
              Start building automations with the confidence that comes from real-time debugging and smart monitoring.
            </p>
            <a
              href={config.AUTH.REGISTER}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-3 bg-white text-primary font-semibold px-8 py-4 rounded-xl text-lg hover:scale-105 transition-all duration-300 font-mono"
            >
              <span>Start Free</span>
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

export default Features;