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
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 sm:mb-6">FluxFlow + Suas Ferramentas Favoritas</h2>
          <p className="text-base sm:text-xl text-muted-foreground max-w-3xl mx-auto px-2">
            Não substituímos suas ferramentas. Potencializamos elas! Veja como FluxFlow se integra e complementa as principais plataformas de automação
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Mobile: Card Layout */}
          <div className="block lg:hidden space-y-6">
            {features.map((feature, index) => (
              <div key={feature.name} className="bg-card rounded-xl border border-border p-4 sm:p-6">
                <h3 className="font-semibold text-foreground mb-4 text-center">{feature.name}</h3>
                
                {/* FluxFlow */}
                <div className="mb-4 p-3 bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-primary text-sm">FluxFlow</span>
                    <div className="flex items-center space-x-2">
                      {getIntegrationIcon(feature.fluxflow.icon)}
                      <span className="text-xs text-foreground">{feature.fluxflow.text}</span>
                    </div>
                  </div>
                </div>

                {/* Other platforms */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Zapier</span>
                    <div className="flex items-center space-x-2 flex-1 ml-4">
                      {getIntegrationIcon(feature.zapier.icon)}
                      <span className="text-xs text-muted-foreground text-right">{feature.zapier.text}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">n8n</span>
                    <div className="flex items-center space-x-2 flex-1 ml-4">
                      {getIntegrationIcon(feature.n8n.icon)}
                      <span className="text-xs text-muted-foreground text-right">{feature.n8n.text}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Power Automate</span>
                    <div className="flex items-center space-x-2 flex-1 ml-4">
                      {getIntegrationIcon(feature.powerAutomate.icon)}
                      <span className="text-xs text-muted-foreground text-right">{feature.powerAutomate.text}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop: Table Layout */}
          <div className="hidden lg:block bg-card rounded-2xl shadow-lg border border-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[800px]">
                <thead className="bg-gradient-to-r from-primary/5 to-accent/5">
                  <tr>
                    <th className="px-4 xl:px-6 py-4 text-left text-sm font-semibold text-foreground w-1/5">
                      Recurso
                    </th>
                    <th className="px-4 xl:px-6 py-4 text-center text-sm font-semibold w-1/5">
                      <div className="flex flex-col items-center space-y-2">
                        <div className="bg-gradient-primary text-white px-3 py-1 rounded-full text-sm font-bold">
                          FluxFlow
                        </div>
                        <span className="text-xs text-muted-foreground">Nossa Plataforma</span>
                      </div>
                    </th>
                    <th className="px-4 xl:px-6 py-4 text-center text-sm font-semibold text-muted-foreground w-1/5">
                      <div className="flex flex-col items-center space-y-1">
                        <span>Zapier</span>
                        <span className="text-xs">Líder Global</span>
                      </div>
                    </th>
                    <th className="px-4 xl:px-6 py-4 text-center text-sm font-semibold text-muted-foreground w-1/5">
                      <div className="flex flex-col items-center space-y-1">
                        <span>n8n</span>
                        <span className="text-xs">Open Source</span>
                      </div>
                    </th>
                    <th className="px-4 xl:px-6 py-4 text-center text-sm font-semibold text-muted-foreground w-1/5">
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
                      <td className="px-4 xl:px-6 py-4 font-medium text-foreground">
                        {feature.name}
                      </td>
                      <td className="px-4 xl:px-6 py-4 text-center">
                        <div className="flex flex-col lg:flex-row items-center justify-center space-y-1 lg:space-y-0 lg:space-x-2">
                          {getIntegrationIcon(feature.fluxflow.icon)}
                          <span className="text-xs xl:text-sm font-medium text-center">{feature.fluxflow.text}</span>
                        </div>
                      </td>
                      <td className="px-4 xl:px-6 py-4 text-center">
                        <div className="flex flex-col lg:flex-row items-center justify-center space-y-1 lg:space-y-0 lg:space-x-2">
                          {getIntegrationIcon(feature.zapier.icon)}
                          <span className="text-xs xl:text-sm text-muted-foreground text-center">{feature.zapier.text}</span>
                        </div>
                      </td>
                      <td className="px-4 xl:px-6 py-4 text-center">
                        <div className="flex flex-col lg:flex-row items-center justify-center space-y-1 lg:space-y-0 lg:space-x-2">
                          {getIntegrationIcon(feature.n8n.icon)}
                          <span className="text-xs xl:text-sm text-muted-foreground text-center">{feature.n8n.text}</span>
                        </div>
                      </td>
                      <td className="px-4 xl:px-6 py-4 text-center">
                        <div className="flex flex-col lg:flex-row items-center justify-center space-y-1 lg:space-y-0 lg:space-x-2">
                          {getIntegrationIcon(feature.powerAutomate.icon)}
                          <span className="text-xs xl:text-sm text-muted-foreground text-center">{feature.powerAutomate.text}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="text-center mt-6 sm:mt-8">
            <div className="mb-4 px-4">
              <p className="text-sm sm:text-lg text-muted-foreground mb-4">
                👉 Use FluxFlow junto com suas ferramentas favoritas e leve suas automações para outro nível.
              </p>
            </div>
            <a
              href="https://app.fluxflow.com.br/auth/cadastro"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hero inline-flex items-center space-x-2 text-sm sm:text-base"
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