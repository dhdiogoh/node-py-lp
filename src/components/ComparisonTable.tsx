import { Link, Zap, Rocket } from 'lucide-react';
import { config } from '@/config/environment';

const ComparisonTable = () => {
  const features = [
    {
      name: 'Visual Automation',
      nodepy: { icon: '🎯', text: 'Intuitive drag-and-drop interface' },
      zapier: { icon: '🔗', text: 'Integrates with Zapier to expand automations' },
      n8n: { icon: '⚡', text: 'Powers n8n with native Python' },
      powerAutomate: { icon: '🚀', text: 'Works together with Power Automate' }
    },
    {
      name: 'Python Support',
      nodepy: { icon: '🐍', text: 'Total Python focus + integrated AI' },
      zapier: { icon: '🔗', text: 'Connects Python with thousands of apps' },
      n8n: { icon: '⚡', text: 'Complements n8n with advanced code' },
      powerAutomate: { icon: '🚀', text: 'Adds Python to corporate flows' }
    },
    {
      name: 'Native Python Code',
      nodepy: { icon: '🤖', text: 'AI generates Python code automatically' },
      zapier: { icon: '🔗', text: 'Sends Python data to Zapier easily' },
      n8n: { icon: '⚡', text: 'Exports Python code to n8n workflows' },
      powerAutomate: { icon: '🚀', text: 'Integrates Python with Office 365' }
    },
    {
      name: 'AI/Machine Learning',
      nodepy: { icon: '🧠', text: 'Integrated AI to generate automations' },
      zapier: { icon: '🔗', text: 'Powers Zapier with custom AI' },
      n8n: { icon: '⚡', text: 'Adds advanced AI to n8n workflows' },
      powerAutomate: { icon: '🚀', text: 'Complements AI Builder with Python AI' }
    },
    {
      name: 'Enterprise Integrations',
      nodepy: { icon: '🌐', text: 'Native REST APIs and webhooks' },
      zapier: { icon: '🔗', text: 'Connects via Zapier with 5000+ apps' },
      n8n: { icon: '⚡', text: 'Syncs data between NodePY and n8n' },
      powerAutomate: { icon: '🚀', text: 'Direct integration with Microsoft 365' }
    },
    {
      name: 'Dedicated Support',
      nodepy: { icon: '💬', text: 'Active Discord community 24/7' },
      zapier: { icon: '🔗', text: 'NodePY + Zapier integration tutorials' },
      n8n: { icon: '⚡', text: 'NodePY + n8n integration guides' },
      powerAutomate: { icon: '🚀', text: 'Corporate support + Microsoft' }
    }
  ];

  const getIntegrationIcon = (iconType: string) => {
    switch (iconType) {
      case 'zapier': return '🔗';
      case 'n8n': return '⚡';
      case 'powerAutomate': return '🚀';
      default: return '🎯';
    }
  };

  return (
    <div className="container mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-section mb-6">
          NodePY vs Other Platforms
        </h2>
        <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
          We don't replace your tools. We supercharge them! See how NodePY integrates and
          complements the main automation platforms
        </p>
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Mobile View */}
        <div className="lg:hidden space-y-8">
          {features.map((feature, featureIndex) => (
            <div key={featureIndex} className="bg-card border border-border rounded-2xl p-6">
              <h3 className="text-xl font-semibold text-foreground mb-6">{feature.name}</h3>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-4 p-4 bg-primary/5 rounded-xl">
                  <div className="text-2xl">{feature.nodepy.icon}</div>
                  <div>
                    <div className="font-semibold text-primary mb-1">NodePY</div>
                    <p className="text-foreground text-sm">{feature.nodepy.text}</p>
                  </div>
                </div>
                
                <div className="grid gap-3">
                  <div className="flex items-start space-x-4 p-3 bg-muted/10 rounded-lg">
                    <div className="text-xl">{feature.zapier.icon}</div>
                    <div>
                      <div className="font-medium text-muted-foreground mb-1 text-sm">+ Zapier</div>
                      <p className="text-muted-foreground text-xs">{feature.zapier.text}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4 p-3 bg-muted/10 rounded-lg">
                    <div className="text-xl">{feature.n8n.icon}</div>
                    <div>
                      <div className="font-medium text-muted-foreground mb-1 text-sm">+ n8n</div>
                      <p className="text-muted-foreground text-xs">{feature.n8n.text}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4 p-3 bg-muted/10 rounded-lg">
                    <div className="text-xl">{feature.powerAutomate.icon}</div>
                    <div>
                      <div className="font-medium text-muted-foreground mb-1 text-sm">+ Power Automate</div>
                      <p className="text-muted-foreground text-xs">{feature.powerAutomate.text}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Table */}
        <div className="hidden lg:block bg-card border border-border rounded-2xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-muted/20">
                <th className="text-left p-6 text-lg font-semibold text-foreground">Feature</th>
                <th className="text-center p-6">
                  <div className="flex flex-col items-center space-y-2">
                    <div className="bg-gradient-primary text-white p-2 rounded-lg">
                      <div className="text-xl">🎯</div>
                    </div>
                    <div className="font-semibold text-primary">NodePY</div>
                  </div>
                </th>
                <th className="text-center p-6">
                  <div className="flex flex-col items-center space-y-2">
                    <div className="bg-muted text-muted-foreground p-2 rounded-lg">
                      <div className="text-xl">🔗</div>
                    </div>
                    <div className="font-medium text-muted-foreground">+ Zapier</div>
                  </div>
                </th>
                <th className="text-center p-6">
                  <div className="flex flex-col items-center space-y-2">
                    <div className="bg-muted text-muted-foreground p-2 rounded-lg">
                      <div className="text-xl">⚡</div>
                    </div>
                    <div className="font-medium text-muted-foreground">+ n8n</div>
                  </div>
                </th>
                <th className="text-center p-6">
                  <div className="flex flex-col items-center space-y-2">
                    <div className="bg-muted text-muted-foreground p-2 rounded-lg">
                      <div className="text-xl">🚀</div>
                    </div>
                    <div className="font-medium text-muted-foreground">+ Power Automate</div>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {features.map((feature, index) => (
                <tr key={index} className="border-t border-border">
                  <td className="p-6 font-semibold text-foreground">{feature.name}</td>
                  <td className="p-6">
                    <div className="flex items-center space-x-3">
                      <div className="text-xl">{feature.nodepy.icon}</div>
                      <div className="text-sm text-foreground">{feature.nodepy.text}</div>
                    </div>
                  </td>
                  <td className="p-6">
                    <div className="flex items-center space-x-3">
                      <div className="text-xl">{feature.zapier.icon}</div>
                      <div className="text-sm text-muted-foreground">{feature.zapier.text}</div>
                    </div>
                  </td>
                  <td className="p-6">
                    <div className="flex items-center space-x-3">
                      <div className="text-xl">{feature.n8n.icon}</div>
                      <div className="text-sm text-muted-foreground">{feature.n8n.text}</div>
                    </div>
                  </td>
                  <td className="p-6">
                    <div className="flex items-center space-x-3">
                      <div className="text-xl">{feature.powerAutomate.icon}</div>
                      <div className="text-sm text-muted-foreground">{feature.powerAutomate.text}</div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-primary rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Ready to Supercharge Your Automations?</h3>
            <p className="text-white/90 mb-8 max-w-2xl mx-auto">
              Start using NodePY today and see how it complements and enhances your existing tools
            </p>
            <a
              href={config.AUTH.REGISTER}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-3 bg-white text-primary font-semibold px-8 py-4 rounded-xl text-lg hover:scale-105 transition-all duration-300"
            >
              <Rocket className="w-5 h-5" />
              <span>Start Free Now</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComparisonTable;
