import { Code, Zap, Webhook, Clock, Users, BarChart3, Smartphone, Database, Mail, Bot } from 'lucide-react';
import ComparisonTable from '@/components/ComparisonTable';
import { config } from '@/config/environment';

const Features = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-hero text-white mb-6">Powerful Features</h1>
            <p className="text-xl text-blue-100 leading-relaxed">
              Discover how NodePY revolutionizes your processes with visual automation, 
              AI-assisted Python programming, real-time webhooks and much more.
            </p>
          </div>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
              {/* Python + AI */}
              <div className="order-2 lg:order-1">
                <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
                  <Code className="w-4 h-4" />
                  <span className="font-medium text-sm">Python + AI Engine</span>
                </div>
                
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                  AI That Writes Python for You
                </h2>
                
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  Describe what you want in natural language and watch NodePY's AI 
                  generate optimized Python code automatically. No more boilerplate, 
                  no more syntax errors.
                </p>

                <div className="space-y-4">
                  {[
                    'AI generates code from natural language descriptions',
                    'Auto-completion with context awareness',
                    'Automatic error detection and fixes',
                    'Code optimization suggestions',
                    '200+ Python libraries included'
                  ].map((feature, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="order-1 lg:order-2">
                <div className="bg-slate-900 rounded-2xl p-6 border border-slate-700">
                  <div className="text-green-400 font-mono text-sm">
                    <div className="mb-2 text-slate-400"># AI generates this automatically:</div>
                    <div>import pandas as pd</div>
                    <div>import requests</div>
                    <div className="mt-2 text-yellow-400"># "Analyze sales data and send report"</div>
                    <div>def analyze_and_report():</div>
                    <div>&nbsp;&nbsp;data = pd.read_csv('sales.csv')</div>
                    <div>&nbsp;&nbsp;insights = ai_analyze(data)</div>
                    <div>&nbsp;&nbsp;send_email(insights)</div>
                    <div className="mt-2 text-cyan-400"># Ready to run!</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Real-time Webhooks */}
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
              <div>
                <div className="bg-gradient-card rounded-2xl p-8 border border-border">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="font-mono text-sm text-green-600">POST /webhook/automation</span>
                  </div>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div>✅ Received: Customer data</div>
                    <div>🧠 AI Processing: Risk analysis</div>
                    <div>📊 Generated: Credit score</div>
                    <div>📧 Sent: Approval email</div>
                    <div className="text-green-600 font-medium">⚡ Total time: 0.3s</div>
                  </div>
                </div>
              </div>

              <div>
                <div className="inline-flex items-center space-x-2 bg-green-500/10 text-green-600 px-4 py-2 rounded-full mb-6">
                  <Webhook className="w-4 h-4" />
                  <span className="font-medium text-sm">Instant Webhooks</span>
                </div>
                
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                  Real-time Automations
                </h2>
                
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  Your automations are instantly available as REST APIs. 
                  Receive webhooks, process data with AI, and respond in milliseconds.
                </p>

                <div className="space-y-4">
                  {[
                    'Instant API deployment',
                    'Sub-second response times',
                    'Automatic scaling',
                    'Built-in authentication',
                    'Real-time monitoring'
                  ].map((feature, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Integration */}
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <div className="inline-flex items-center space-x-2 bg-blue-500/10 text-blue-600 px-4 py-2 rounded-full mb-6">
                  <Zap className="w-4 h-4" />
                  <span className="font-medium text-sm">Universal Integration</span>
                </div>
                
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                  Works with Everything
                </h2>
                
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  NodePY doesn't replace your favorite tools - it supercharges them. 
                  Integrate seamlessly with n8n, Make, Zapier and hundreds of other platforms.
                </p>

                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: Database, name: 'Databases' },
                    { icon: Mail, name: 'Email Services' },
                    { icon: Smartphone, name: 'Mobile Apps' },
                    { icon: Bot, name: 'AI Services' }
                  ].map((integration, index) => (
                    <div key={index} className="flex items-center space-x-3 bg-card border border-border rounded-xl p-4">
                      <integration.icon className="w-5 h-5 text-primary" />
                      <span className="text-foreground font-medium">{integration.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="order-1 lg:order-2">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-primary opacity-10 rounded-2xl blur-xl"></div>
                  <div className="relative bg-card border border-border rounded-2xl p-6">
                    <div className="text-center mb-6">
                      <h3 className="text-lg font-semibold text-foreground">Integration Hub</h3>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      {['n8n', 'Make', 'Zapier', 'APIs', 'DBs', 'CRMs'].map((tool, index) => (
                        <div key={index} className="bg-primary/10 text-primary rounded-lg p-3 text-center text-sm font-medium">
                          {tool}
                        </div>
                      ))}
                    </div>
                    <div className="text-center mt-4">
                      <div className="inline-flex items-center space-x-2 text-muted-foreground text-sm">
                        <span>+200 more integrations</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 bg-surface">
        <ComparisonTable />
      </section>

      {/* Additional Features */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-section mb-6">Everything You Need</h2>
              <p className="text-xl text-muted-foreground">
                A complete platform for Python automation with AI
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: Clock,
                  title: '24/7 Monitoring',
                  description: 'Automatic monitoring and alerts for all your automations'
                },
                {
                  icon: Users,
                  title: 'Team Collaboration',
                  description: 'Share automations and collaborate with your team'
                },
                {
                  icon: BarChart3,
                  title: 'Analytics Dashboard',
                  description: 'Detailed insights and performance metrics'
                },
                {
                  icon: Code,
                  title: 'Version Control',
                  description: 'Git integration and automatic versioning'
                },
                {
                  icon: Smartphone,
                  title: 'Mobile Ready',
                  description: 'Monitor and manage from any device'
                },
                {
                  icon: Bot,
                  title: 'AI Assistant',
                  description: 'Built-in AI helper for debugging and optimization'
                }
              ].map((feature, index) => (
                <div key={index} className="card-feature text-center">
                  <div className="bg-gradient-primary text-white p-4 rounded-2xl w-16 h-16 flex items-center justify-center mx-auto mb-6">
                    <feature.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Experience NodePY?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Start automating with powerful Python tools.
            </p>
            <a
              href={config.AUTH.REGISTER}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hero text-lg mt-8 inline-block"
            >
              Try All Features Free
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Features;
