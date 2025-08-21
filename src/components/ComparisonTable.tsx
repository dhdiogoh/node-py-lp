import { Link, Zap, Rocket } from 'lucide-react';

const ComparisonTable = () => {
  const features = [
    {
      name: 'Automação Visual',
      fluxflow: { icon: '🎯', text: 'Interface drag-and-drop intuitiva' },
      zapier: { icon: '🔗', text: 'Integra com Zapier para expandir automações' },
      n8n: { icon: '⚡', text: 'Potencializa n8n com Python nativo' },
      powerAutomate: { icon: '🚀', text: 'Trabalha junto com Power Automate' }
    },
    {
      name: 'Suporte Python',
      fluxflow: { icon: '🐍', text: 'Foco total Python + IA integrada' },
      zapier: { icon: '🔗', text: 'Conecta Python com milhares de apps' },
      n8n: { icon: '⚡', text: 'Complementa n8n com código avançado' },
      powerAutomate: { icon: '🚀', text: 'Adiciona Python aos fluxos corporativos' }
    },
    {
      name: 'Código Python Nativo',
      fluxflow: { icon: '🤖', text: 'IA gera código Python automaticamente' },
      zapier: { icon: '🔗', text: 'Envia dados Python para Zapier facilmente' },
      n8n: { icon: '⚡', text: 'Exporta código Python para n8n workflows' },
      powerAutomate: { icon: '🚀', text: 'Integra Python com Office 365' }
    },
    {
      name: 'IA/Machine Learning',
      fluxflow: { icon: '🧠', text: 'IA integrada para gerar automações' },
      zapier: { icon: '🔗', text: 'Potencializa Zapier com IA personalizada' },
      n8n: { icon: '⚡', text: 'Adiciona IA avançada aos workflows n8n' },
      powerAutomate: { icon: '🚀', text: 'Complementa AI Builder com Python IA' }
    },
    {
      name: 'Integrações Empresariais',
      fluxflow: { icon: '🌐', text: 'APIs REST nativas e webhooks' },
      zapier: { icon: '🔗', text: 'Conecta via Zapier com 5000+ apps' },
      n8n: { icon: '⚡', text: 'Sincroniza dados entre FluxFlow e n8n' },
      powerAutomate: { icon: '🚀', text: 'Integração direta com Microsoft 365' }
    },
    {
      name: 'Suporte Dedicado BR',
      fluxflow: { icon: '🇧🇷', text: 'Discord ativo em português 24/7' },
      zapier: { icon: '🔗', text: 'Tutorials FluxFlow + Zapier em português' },
      n8n: { icon: '⚡', text: 'Guias de integração FluxFlow + n8n BR' },
      powerAutomate: { icon: '🚀', text: 'Suporte corporativo Brasil + Microsoft' }
    }
  ];

  const getIntegrationIcon = (iconType: string) => {
    switch (iconType) {
      case '🔗':
        return <Link className="w-5 h-5 text-primary" />;
      case '⚡':
        return <Zap className="w-5 h-5 text-accent" />;
      case '🚀':
        return <Rocket className="w-5 h-5 text-success" />;
      default:
        return <span className="text-lg">{iconType}</span>;
    }
  };

  return (
    <section className="py-20 bg-surface">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-section mb-6">FluxFlow + Suas Ferramentas Favoritas</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Não substituímos suas ferramentas. Potencializamos elas! Veja como FluxFlow se integra e complementa as principais plataformas de automação
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="bg-card rounded-2xl shadow-lg border border-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-primary/5 to-accent/5">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Recurso
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-semibold">
                      <div className="flex flex-col items-center space-y-2">
                        <div className="bg-gradient-primary text-white px-3 py-1 rounded-full text-sm font-bold">
                          FluxFlow
                        </div>
                        <span className="text-xs text-muted-foreground">Nossa Plataforma</span>
                      </div>
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-muted-foreground">
                      <div className="flex flex-col items-center space-y-1">
                        <span>Zapier</span>
                        <span className="text-xs">Líder Global</span>
                      </div>
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-muted-foreground">
                      <div className="flex flex-col items-center space-y-1">
                        <span>n8n</span>
                        <span className="text-xs">Open Source</span>
                      </div>
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-muted-foreground">
                      <div className="flex flex-col items-center space-y-1">
                        <span>Power Automate</span>
                        <span className="text-xs">Microsoft</span>
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {features.map((feature, index) => (
                    <tr 
                      key={feature.name}
                      className={`border-t border-border ${index % 2 === 0 ? 'bg-background' : 'bg-surface/50'}`}
                    >
                      <td className="px-6 py-4 font-medium text-foreground">
                        {feature.name}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center space-x-2">
                          {getIntegrationIcon(feature.fluxflow.icon)}
                          <span className="text-sm font-medium">{feature.fluxflow.text}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center space-x-2">
                          {getIntegrationIcon(feature.zapier.icon)}
                          <span className="text-sm text-muted-foreground">{feature.zapier.text}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center space-x-2">
                          {getIntegrationIcon(feature.n8n.icon)}
                          <span className="text-sm text-muted-foreground">{feature.n8n.text}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center space-x-2">
                          {getIntegrationIcon(feature.powerAutomate.icon)}
                          <span className="text-sm text-muted-foreground">{feature.powerAutomate.text}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="text-center mt-8">
            <div className="mb-4">
              <p className="text-lg text-muted-foreground mb-4">
                👉 Use FluxFlow junto com suas ferramentas favoritas e leve suas automações para outro nível.
              </p>
            </div>
            <a
              href="https://app.fluxflow.com.br/auth/cadastro"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hero inline-flex items-center space-x-2"
            >
              <span>Começar Gratuitamente Agora</span>
              <span className="animate-bounce-gentle">🚀</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComparisonTable;