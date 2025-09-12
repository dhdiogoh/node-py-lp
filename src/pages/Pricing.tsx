import { Zap, CheckCircle, Rocket, ArrowRight, Target, Users, Clock } from 'lucide-react';
import { config } from '@/config/environment';

const Pricing = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-hero text-white mb-6 font-mono">Simple, Predictable Pricing</h1>
            <p className="text-xl text-blue-100 leading-relaxed">
              No per-step charges. No surprises. Build complex automations with confidence.
            </p>
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-green-400 to-blue-500 text-white px-6 py-3 rounded-full font-mono font-bold mt-6">
              <span>💡</span>
              <span>One workflow = one execution</span>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Comparison */}
      <section className="py-20 bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6 font-mono">
              See the Difference
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Compare what you'd pay with traditional per-step pricing vs NodePY's per-execution model
            </p>
          </div>

          <div className="max-w-5xl mx-auto overflow-x-auto">
            <table className="w-full border-collapse bg-slate-800/50 backdrop-blur-sm rounded-2xl overflow-hidden shadow-2xl border border-slate-700">
              <thead>
                <tr className="bg-gradient-to-r from-slate-700 to-slate-600">
                  <th className="p-6 text-left font-bold text-lg text-white font-mono">Workflow Size</th>
                  <th className="p-6 text-center font-bold text-lg text-white font-mono">Zapier</th>
                  <th className="p-6 text-center font-bold text-lg text-white font-mono">n8n Cloud</th>
                  <th className="p-6 text-center font-bold text-lg">
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
                        <Zap className="w-5 h-5 text-white" />
                      </div>
                      <span className="text-white font-mono">NodePY</span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    workflow: '20-step automation',
                    zapier: '$19.80',
                    n8n: '$20.00',
                    nodepy: '$0.004',
                    savings: '99.98%'
                  },
                  {
                    workflow: '50-step automation',
                    zapier: '$49.50',
                    n8n: '$50.00',
                    nodepy: '$0.004',
                    savings: '99.99%'
                  },
                  {
                    workflow: '100-step automation',
                    zapier: '$99.00',
                    n8n: '$100.00',
                    nodepy: '$0.004',
                    savings: '99.996%'
                  }
                ].map((comparison, index) => (
                  <tr key={index} className="border-t border-slate-600/50">
                    <td className="p-6">
                      <div className="font-semibold text-white font-mono">{comparison.workflow}</div>
                    </td>
                    <td className="p-6 text-center">
                      <div className="bg-red-900/30 border border-red-500/30 rounded-lg p-3">
                        <div className="text-xl font-bold text-red-400 font-mono">{comparison.zapier}</div>
                        <div className="text-xs text-red-300">per execution</div>
                      </div>
                    </td>
                    <td className="p-6 text-center">
                      <div className="bg-orange-900/30 border border-orange-500/30 rounded-lg p-3">
                        <div className="text-xl font-bold text-orange-400 font-mono">{comparison.n8n}</div>
                        <div className="text-xs text-orange-300">per execution</div>
                      </div>
                    </td>
                    <td className="p-6 text-center">
                      <div className="bg-gradient-to-r from-green-900/50 to-blue-900/50 border border-green-400/30 rounded-lg p-3">
                        <div className="text-xl font-bold text-green-400 font-mono">{comparison.nodepy}</div>
                        <div className="text-xs text-green-300">per execution</div>
                        <div className="text-xs text-blue-300 font-bold">Save {comparison.savings}</div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-6 font-mono">
              Choose Your Plan
            </h2>
            <p className="text-xl text-muted-foreground">
              Start free, scale when you're ready. No hidden costs.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Free Plan */}
            <div className="bg-card border-2 border-dashed border-muted-foreground/20 rounded-2xl p-8 relative">
              <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-green-500 to-teal-600 text-white px-4 py-2 rounded-full mb-6">
                <Zap className="w-4 h-4" />
                <span className="font-semibold font-mono">Free Plan</span>
              </div>
              
              <div className="mb-8">
                <div className="text-5xl font-bold text-foreground mb-2 font-mono">$0</div>
                <div className="text-muted-foreground">Up to 250 executions/month</div>
                <div className="text-sm text-green-600 font-medium mt-2">Perfect for testing and small projects</div>
              </div>

              <div className="space-y-4 mb-8">
                {[
                  'Real-time debugging tools',
                  'Smart monitoring dashboard',
                  'n8n & Zapier integrations',
                  'Community support',
                  'No per-step charges ever'
                ].map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-foreground">{feature}</span>
                  </div>
                ))}
              </div>

              <a
                href={config.AUTH.REGISTER}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-gradient-to-r from-green-500 to-teal-600 text-white font-semibold py-4 px-6 rounded-xl text-center hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2 font-mono"
              >
                <span>Start Free</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Pro Plan */}
            <div className="bg-gradient-to-br from-primary/5 to-accent/5 border-2 border-primary/50 rounded-2xl p-8 relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-primary text-white text-sm font-bold px-6 py-2 rounded-full">
                MOST POPULAR
              </div>
              
              <div className="inline-flex items-center space-x-2 bg-gradient-primary text-white px-4 py-2 rounded-full mb-6 mt-4">
                <Rocket className="w-4 h-4" />
                <span className="font-semibold font-mono">Pro Plan</span>
              </div>
              
              <div className="mb-8">
                <div className="text-5xl font-bold text-foreground mb-2 font-mono">$24</div>
                <div className="text-muted-foreground">Fixed monthly price</div>
                <div className="text-sm text-primary font-medium mt-2">Unlimited executions above 250/month</div>
              </div>

              <div className="space-y-4 mb-8">
                {[
                  'Everything in Free plan',
                  'Unlimited executions',
                  'Priority support',
                  'Advanced analytics',
                  'Team collaboration',
                  'SLA guarantee'
                ].map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-foreground">{feature}</span>
                  </div>
                ))}
              </div>

              <a
                href={config.AUTH.REGISTER}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-gradient-primary text-white font-semibold py-4 px-6 rounded-xl text-center hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2 font-mono"
              >
                <span>Coming Soon</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Benefits */}
          <div className="mt-20 max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 border border-blue-500/20 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-foreground mb-8 text-center font-mono">Why Our Pricing Works</h3>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <Target className="w-12 h-12 text-blue-500 mx-auto mb-4" />
                  <h4 className="text-lg font-bold text-foreground mb-3 font-mono">Focus on Value</h4>
                  <p className="text-muted-foreground text-sm">
                    Build complex, valuable automations without worrying about step counts
                  </p>
                </div>
                <div className="text-center">
                  <Users className="w-12 h-12 text-green-500 mx-auto mb-4" />
                  <h4 className="text-lg font-bold text-foreground mb-3 font-mono">Scale Your Team</h4>
                  <p className="text-muted-foreground text-sm">
                    Predictable costs make it easy to budget and scale your automation team
                  </p>
                </div>
                <div className="text-center">
                  <Clock className="w-12 h-12 text-purple-500 mx-auto mb-4" />
                  <h4 className="text-lg font-bold text-foreground mb-3 font-mono">Ship Faster</h4>
                  <p className="text-muted-foreground text-sm">
                    No cost anxiety means faster iteration and better automations
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-surface">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-12 text-center font-mono">
              Frequently Asked Questions
            </h2>

            <div className="space-y-8">
              {[
                {
                  question: 'How is NodePY different from Zapier or n8n pricing?',
                  answer: 'Traditional platforms charge per step - if your workflow has 20 steps, you pay for 20 operations. NodePY charges per complete workflow execution, so that same 20-step workflow costs the same as a 1-step workflow.'
                },
                {
                  question: 'What counts as an "execution"?',
                  answer: 'An execution is one complete run of your automation workflow, from start to finish. Whether your workflow has 5 steps or 500 steps, it counts as one execution.'
                },
                {
                  question: 'Can I still use n8n and Zapier with NodePY?',
                  answer: 'Absolutely! NodePY is designed to complement your existing automation tools. Use NodePY for complex data processing and debugging, then integrate with n8n/Zapier via webhooks.'
                },
                {
                  question: 'Is there a free tier forever?',
                  answer: 'Yes! Our free tier gives you 250 executions per month forever. Perfect for testing, learning, and small automation projects.'
                }
              ].map((faq, index) => (
                <div key={index} className="bg-card border border-border rounded-xl p-6">
                  <h3 className="text-lg font-bold text-foreground mb-3 font-mono">{faq.question}</h3>
                  <p className="text-muted-foreground">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight font-mono">
              Ready to Stop Counting Steps?
            </h2>
            <p className="text-xl text-blue-100">
              Join developers who build without cost anxiety. Start with 250 free executions.
            </p>
            <a
              href={config.AUTH.REGISTER}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-3 bg-white text-primary font-semibold px-8 py-4 rounded-xl text-lg hover:scale-105 transition-all duration-300 font-mono"
            >
              <span>Start Free Today</span>
              <ArrowRight className="w-5 h-5" />
            </a>
            <div className="text-sm text-blue-200 font-mono">
              No credit card required • Cancel anytime
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Pricing;