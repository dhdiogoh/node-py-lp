import { Zap, CheckCircle, HelpCircle, Heart, Users, Lightbulb } from 'lucide-react';
import { config } from '@/config/environment';

const Pricing = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-hero text-white mb-6">100% Free</h1>
            <p className="text-xl text-blue-100 leading-relaxed">
              Access all NodePY features without paying anything. Python automation, 
              API publishing, unlimited integrations and much more. Everything free during our initial phase.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            {/* Free Plan Card */}
            <div className="bg-gradient-card rounded-3xl p-8 md:p-12 border border-border shadow-xl text-center">
              <div className="inline-flex items-center space-x-2 bg-green-500/10 text-green-600 px-4 py-2 rounded-full mb-6">
                <Heart className="w-4 h-4" />
                <span className="font-semibold text-sm">Community Favorite</span>
              </div>
              
              <div className="mb-8">
                <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-2">
                  <span className="font-bold text-lg">NodePY Free</span>
                </h2>
                <p className="text-lg text-muted-foreground">
                  Full platform, no limits
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 text-left mb-12">
                {[
                  'Complete Python IDE',
                  'Unlimited automations',
                  'REST API publishing',
                  'Real-time webhooks',
                  'n8n, Make, Zapier integration',
                  'Discord community support',
                  '200+ Python libraries',
                  'Automatic scaling'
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
                className="btn-hero text-lg"
              >
                Start Free Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Why Free Section */}
      <section className="py-20 bg-surface">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-section mb-6">Why Are We Free?</h2>
            <p className="text-xl text-muted-foreground mb-12">
              Understand the reasons behind our decision to offer NodePY for free
            </p>

            <div className="grid md:grid-cols-3 gap-8 text-center">
              {[
                {
                  icon: Users,
                  title: 'Growing Community',
                  description: 'We believe in democratizing Python automation. A larger community means better feedback and innovation.'
                },
                {
                  icon: Lightbulb,
                  title: 'Product Development',
                  description: 'Your usage helps us improve the platform. Every automation helps us build better tools and features.'
                },
                {
                  icon: Heart,
                  title: 'Mission Impact',
                  description: 'We want to revolutionize how people automate tasks. Accessibility is our priority.'
                }
              ].map((item, index) => (
                <div key={index} className="card-feature text-center">
                  <div className="bg-gradient-primary text-white p-4 rounded-2xl w-16 h-16 flex items-center justify-center mx-auto mb-6">
                    <item.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-section text-center mb-12">Frequently Asked Questions</h2>
            
            <div className="space-y-8">
              {[
                {
                  question: "Is it really 100% free?",
                  answer: "Yes! NodePY is completely free during our initial phase. This includes all features: Python automation, API publishing, unlimited integrations and community support."
                },
                {
                  question: "Are there usage limits?",
                  answer: "No usage limits during the free phase. You can create unlimited automations, process unlimited data, and publish as many APIs as needed."
                },
                {
                  question: "Can I use NodePY for commercial projects?",
                  answer: "Yes! You can use NodePY for personal, business and commercial projects without any restrictions."
                },
                {
                  question: "When will you start charging?",
                  answer: "We're focused on building the best product first. When we introduce paid plans, the free tier will remain robust and useful."
                },
                {
                  question: "What's included in the free plan?",
                  answer: "Everything! Complete Python IDE, API publishing, webhooks, integrations with n8n/Make/Zapier, Discord support and 200+ Python libraries."
                }
              ].map((faq, index) => (
                <div key={index} className="bg-card border border-border rounded-2xl p-6">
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
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Automate with Python?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Join thousands of developers who are already automating with NodePY
            </p>
            <a
              href={config.AUTH.REGISTER}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hero text-lg mt-8 inline-block"
            >
              Start Your First Automation
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Pricing;
