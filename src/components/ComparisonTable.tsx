import { Check, X, AlertTriangle } from 'lucide-react';

const ComparisonTable = () => {
  const features = [
    {
      name: 'Automação Visual',
      fluxflow: { status: 'check', text: '✅ Interface drag-and-drop' },
      zapier: { status: 'check', text: '✅ Sim' },
      n8n: { status: 'check', text: '✅ Sim' },
      powerAutomate: { status: 'check', text: '✅ Sim' }
    },
    {
      name: 'Suporte Python',
      fluxflow: { status: 'check', text: '✅ Foco total Python + IA' },
      zapier: { status: 'x', text: '❌ Limitado' },
      n8n: { status: 'x', text: '❌ Básico' },
      powerAutomate: { status: 'x', text: '❌ Não' }
    },
    {
      name: 'Preço Mensal',
      fluxflow: { status: 'check', text: '🎉 Gratuito' },
      zapier: { status: 'warning', text: '$19.99/mês' },
      n8n: { status: 'warning', text: '$50/mês' },
      powerAutomate: { status: 'warning', text: '$15/mês' }
    },
    {
      name: 'Código Python Nativo',
      fluxflow: { status: 'check', text: '✅ Ilimitado com IA' },
      zapier: { status: 'x', text: '❌ Não suporta' },
      n8n: { status: 'x', text: '❌ Limitado' },
      powerAutomate: { status: 'x', text: '❌ Não suporta' }
    },
    {
      name: 'IA/Machine Learning',
      fluxflow: { status: 'check', text: '✅ IA integrada nativamente' },
      zapier: { status: 'warning', text: '⚠️ Integrações limitadas' },
      n8n: { status: 'warning', text: '⚠️ Via APIs externas' },
      powerAutomate: { status: 'warning', text: '⚠️ AI Builder básico' }
    },
    {
      name: 'Suporte Dedicado BR',
      fluxflow: { status: 'check', text: '✅ Discord ativo em português' },
      zapier: { status: 'warning', text: '⚠️ Comunidade global' },
      n8n: { status: 'warning', text: '⚠️ Comunidade global' },
      powerAutomate: { status: 'warning', text: '⚠️ Suporte Microsoft' }
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'check':
        return <Check className="w-5 h-5 text-success" />;
      case 'x':
        return <X className="w-5 h-5 text-destructive" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-warning" />;
      default:
        return null;
    }
  };

  return (
    <section className="py-20 bg-surface">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-section mb-6">Por Que FluxFlow?</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Compare nossos recursos com outras soluções do mercado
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
                          {getStatusIcon(feature.fluxflow.status)}
                          <span className="text-sm font-medium">{feature.fluxflow.text}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center space-x-2">
                          {getStatusIcon(feature.zapier.status)}
                          <span className="text-sm text-muted-foreground">{feature.zapier.text}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center space-x-2">
                          {getStatusIcon(feature.n8n.status)}
                          <span className="text-sm text-muted-foreground">{feature.n8n.text}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center space-x-2">
                          {getStatusIcon(feature.powerAutomate.status)}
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