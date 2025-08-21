import { Code, Zap, Webhook, Clock, Users, BarChart3, Smartphone, Database, Mail, Bot } from 'lucide-react';
import ComparisonTable from '@/components/ComparisonTable';

const Recursos = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-hero text-white mb-6">Recursos Poderosos</h1>
            <p className="text-xl text-blue-100 leading-relaxed">
              Descubra como o FluxFlow revoluciona seus processos com automação visual, 
              programação Python assistida por IA, webhooks em tempo real e muito mais.
            </p>
          </div>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Code,
                title: 'Automação Visual',
                description: 'Interface drag-and-drop intuitiva para criar fluxos complexos sem programação',
                gradient: 'from-blue-500 to-purple-600'
              },
              {
                icon: Bot,
                title: 'Python + IA',
                description: 'Programe automações complexas usando Python com assistência de IA',
                gradient: 'from-purple-500 to-pink-600'
              },
              {
                icon: Webhook,
                title: 'Webhooks Inteligentes',
                description: 'Receba dados em tempo real de qualquer sistema',
                gradient: 'from-pink-500 to-red-600'
              },
              {
                icon: Clock,
                title: 'Agendamentos Avançados',
                description: 'Execute fluxos automaticamente em horários programados',
                gradient: 'from-red-500 to-orange-600'
              },
              {
                icon: Users,
                title: 'Gestão de Equipes',
                description: 'Gerencie usuários, defina permissões e colabore em equipe',
                gradient: 'from-orange-500 to-yellow-600'
              },
              {
                icon: BarChart3,
                title: 'Relatórios e Analytics',
                description: 'Monitore execuções, analise performance e acompanhe métricas detalhadas',
                gradient: 'from-yellow-500 to-green-600'
              }
            ].map((feature, index) => (
              <div key={index} className="card-feature">
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${feature.gradient} mb-4`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Features */}
      <section className="py-20 bg-surface">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-section mb-6">Recursos Avançados</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {[
              {
                icon: Database,
                title: 'Integrações Avançadas',
                description: 'Conecte com qualquer banco de dados, API REST, GraphQL, planilhas do Google, Excel e mais de 1000+ serviços.',
                features: ['APIs REST e GraphQL', 'Bancos SQL e NoSQL', 'Planilhas Google/Excel', 'Webhooks bidirecionais']
              },
              {
                icon: Mail,
                title: 'Comunicação Inteligente',
                description: 'Envie emails, SMS, notificações push e integre com Slack, Discord, WhatsApp e outras plataformas.',
                features: ['Email marketing avançado', 'SMS e WhatsApp', 'Notificações push', 'Integração Slack/Discord']
              },
              {
                icon: Smartphone,
                title: 'Acesso Multiplataforma',
                description: 'Trabalhe de qualquer lugar com apps nativos para iOS, Android e acesso web responsivo.',
                features: ['App iOS nativo', 'App Android nativo', 'Interface web responsiva', 'Sincronização em tempo real']
              },
              {
                icon: Zap,
                title: 'Performance e Escalabilidade',
                description: 'Infraestrutura cloud que escala automaticamente, com execução paralela e otimização contínua.',
                features: ['Auto-scaling automático', 'Execução paralela', 'Cache inteligente', 'CDN global']
              }
            ].map((feature, index) => (
              <div key={index} className="card-feature">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="bg-gradient-primary text-white p-2 rounded-lg">
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">{feature.title}</h3>
                </div>
                <p className="text-muted-foreground mb-4">{feature.description}</p>
                <ul className="space-y-2">
                  {feature.features.map((item, idx) => (
                    <li key={idx} className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                      <span className="text-sm text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison */}
      <ComparisonTable />

      {/* CTA */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-4xl font-bold text-white mb-6">
              Explore Todos os Recursos
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Comece gratuitamente e descubra o poder da automação Python + IA
            </p>
            <a
              href="https://app.fluxflow.com.br/auth/cadastro"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hero text-lg"
            >
              Começar Grátis Agora
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Recursos;