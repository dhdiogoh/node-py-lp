import { Brain, Code, Zap, ArrowRight, CheckCircle, Lightbulb } from 'lucide-react';
import InteractiveIDE from '@/components/InteractiveIDE';

const AutomacaoPythonIA = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-hero text-white">
                Python + IA{' '}
                <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  Visual
                </span>
              </h1>
              <p className="text-xl text-blue-100 leading-relaxed">
                Revolucione suas automações com Python assistido por Inteligência Artificial. 
                Descreva o que precisa em linguagem natural e nossa IA gera o código automaticamente.
              </p>
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 w-fit">
                <Brain className="w-4 h-4 text-cyan-400" />
                <span className="text-white text-sm font-medium">IA Escreve Python para Você</span>
              </div>
            </div>
            <div className="animate-slide-up">
              <InteractiveIDE />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-section mb-6">Como Funciona</h2>
            <p className="text-xl text-muted-foreground">
              Três passos simples para criar automações Python com IA
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                number: '1',
                title: 'Descreva em Português',
                description: 'Quero ler um arquivo Excel, filtrar dados por data e enviar relatório por email',
                icon: Lightbulb,
                color: 'from-blue-500 to-purple-600'
              },
              {
                number: '2',
                title: 'IA Gera o Código',
                description: 'Nossa IA analisa sua descrição e gera código Python otimizado automaticamente',
                icon: Brain,
                color: 'from-purple-500 to-pink-600'
              },
              {
                number: '3',
                title: 'Execute e Publique',
                description: 'Teste, ajuste se necessário e publique como API ou webhook para uso automático',
                icon: Zap,
                color: 'from-pink-500 to-red-600'
              }
            ].map((step, index) => (
              <div key={index} className="relative">
                <div className="card-feature text-center">
                  <div className={`w-16 h-16 bg-gradient-to-r ${step.color} rounded-full flex items-center justify-center mx-auto mb-6`}>
                    <span className="text-2xl font-bold text-white">{step.number}</span>
                  </div>
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${step.color} mb-4`}>
                    <step.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
                {index < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="w-8 h-8 text-muted-foreground" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-surface">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-section mb-6">Python + IA: Recursos Únicos</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {[
              {
                icon: Brain,
                title: 'IA que Entende Contexto',
                description: 'Nossa IA compreende suas necessidades e gera código Python personalizado para cada situação.',
                features: [
                  'Análise de linguagem natural',
                  'Geração de código contextual',
                  'Otimização automática',
                  'Sugestões inteligentes'
                ]
              },
              {
                icon: Code,
                title: 'Python Nativo Completo',
                description: 'Use toda a potência do Python: pandas, requests, numpy, sklearn e milhares de bibliotecas.',
                features: [
                  'Todas as bibliotecas Python',
                  'Manipulação de dados avançada',
                  'Machine Learning integrado',
                  'APIs e integrações ilimitadas'
                ]
              }
            ].map((feature, index) => (
              <div key={index} className="card-feature">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="bg-gradient-primary text-white p-3 rounded-xl">
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-semibold text-foreground">{feature.title}</h3>
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed">{feature.description}</p>
                <div className="space-y-3">
                  {feature.features.map((item, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-success" />
                      <span className="text-foreground">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-section mb-6">Casos de Uso Reais</h2>
            <p className="text-xl text-muted-foreground">
              Veja exemplos práticos de automações Python + IA
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Análise de Vendas IA',
                description: 'IA analisa dados de vendas, detecta padrões e prediz tendências',
                code: 'ff.ai.analyze_sales(data, predict_days=30)'
              },
              {
                title: 'Email Marketing Inteligente',
                description: 'IA segmenta clientes e gera conteúdo personalizado automaticamente',
                code: 'ff.ai.smart_segmentation(customers, goal="conversion")'
              },
              {
                title: 'Processamento de Documentos',
                description: 'IA extrai dados de PDFs, imagens e documentos automaticamente',
                code: 'ff.ai.extract_data(document, fields=["nome", "cpf"])'
              },
              {
                title: 'Chatbot Inteligente',
                description: 'IA responde clientes baseado na base de conhecimento da empresa',
                code: 'ff.ai.chatbot(message, knowledge_base="empresa")'
              },
              {
                title: 'Detecção de Fraudes',
                description: 'IA monitora transações e detecta atividades suspeitas em tempo real',
                code: 'ff.ai.fraud_detection(transaction, threshold=0.8)'
              },
              {
                title: 'Otimização de Processos',
                description: 'IA analisa fluxos de trabalho e sugere melhorias automáticas',
                code: 'ff.ai.optimize_workflow(process, metric="efficiency")'
              }
            ].map((useCase, index) => (
              <div key={index} className="card-feature">
                <h3 className="text-lg font-semibold text-foreground mb-3">{useCase.title}</h3>
                <p className="text-muted-foreground mb-4 text-sm leading-relaxed">{useCase.description}</p>
                <div className="bg-slate-900 rounded-lg p-3">
                  <code className="text-green-400 text-sm font-mono">{useCase.code}</code>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Pronto para Criar com Python + IA?
            </h2>
            <p className="text-xl text-blue-100">
              Comece gratuitamente e descubra como a IA pode turbinar suas automações Python
            </p>
            <a
              href="https://app.fluxflow.com.br/auth/cadastro"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hero text-lg"
            >
              Experimentar Python + IA Grátis
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default AutomacaoPythonIA;