import { useState, useEffect, useRef } from 'react';
import { Play, Cpu, Terminal, CheckCircle, AlertCircle, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

const InteractiveIDE = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [outputLines, setOutputLines] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState('');
  const [progress, setProgress] = useState(0);
  const [executionStage, setExecutionStage] = useState('');
  const terminalRef = useRef<HTMLDivElement>(null);
  const typewriterTimeouts = useRef<NodeJS.Timeout[]>([]);

  const codeExamples = [
    {
      filename: 'Email_Processor.py',
      code: `# NodePY - Email Automation
import nodepy as ff
import pandas as pd
from datetime import datetime

def email_processor():
    emails = ff.get_emails(filter="unread")
    
    # Process emails with pandas
    df = pd.DataFrame(emails)
    important_emails = df[df['priority'] == 'high']
    
    # Generate summary report
    report = f"""
    Email Summary Report
    Total emails: {len(emails)}
    High priority: {len(important_emails)}
    Generated: {datetime.now()}
    """
    
    # Send automatically
    ff.send_email(
        to="team@company.com",
        subject="Email Summary - " + str(datetime.now()),
        body=report
    )
    
    return f"Processed {len(emails)} emails successfully"`
    },
    {
      filename: 'Sales_Analytics.py', 
      code: `# Sales Analytics - NodePY
import nodepy as ff
import pandas as pd
import matplotlib.pyplot as plt

def sales_analytics():
    # Connect to database
    sales_data = ff.connect.database(
        query="SELECT * FROM sales WHERE date >= '2024-01-01'"
    )
    
    # Analyze data with pandas
    df = pd.DataFrame(sales_data)
    monthly_sales = df.groupby('month').sum()
    top_products = df.groupby('product').sum().sort_values('amount', ascending=False)
    
    # Calculate predictions using statistical methods
    predictions = {
        'next_month': monthly_sales['amount'].mean() * 1.1,
        'trend': 'increasing' if monthly_sales['amount'].iloc[-1] > monthly_sales['amount'].iloc[-2] else 'decreasing'
    }
    
    # Create dashboard
    ff.create_dashboard({
        'title': 'Sales Analytics Dashboard', 
        'monthly_sales': monthly_sales.to_dict(),
        'top_products': top_products.head(5).to_dict(),
        'predictions': predictions
    })
    
    return "Dashboard updated with analytics"`
    },
    {
      filename: 'Email_Marketing.py',
      code: `# Email Marketing Automation - NodePY
import nodepy as ff
import pandas as pd

def email_marketing_campaign():
    # Get customer data
    customers = ff.get_customers()
    df = pd.DataFrame(customers)
    
    # Segment customers by purchase behavior
    high_value = df[df['total_spent'] > 1000]
    new_customers = df[df['days_since_signup'] <= 30]
    inactive = df[df['last_purchase_days'] > 90]
    
    segments = [
        {'name': 'high_value', 'data': high_value},
        {'name': 'new_customers', 'data': new_customers}, 
        {'name': 'inactive', 'data': inactive}
    ]
    
    for segment in segments:
        # Create personalized content based on segment
        if segment['name'] == 'high_value':
            subject = "Exclusive VIP Offers Inside!"
            template = "vip_offers.html"
        elif segment['name'] == 'new_customers':
            subject = "Welcome! Here's your starter guide"
            template = "welcome_guide.html"
        else:
            subject = "We miss you! Come back for 20% off"
            template = "win_back.html"
        
        # Schedule emails
        ff.schedule_email(
            recipients=segment['data']['email'].tolist(),
            subject=subject,
            template=template
        )
    
    return f"Campaign created for {len(segments)} segments"`
    }
  ];

  const executionSteps = [
    [
      { text: '🐍 NodePY inicializando...', delay: 500 },
      { text: '✅ Conectado ao banco de emails', delay: 800 },
      { text: '🔍 Buscando emails não lidos...', delay: 1000 },
      { text: '📊 47 emails encontrados', delay: 600 },
      { text: '📈 Analisando conteúdo com pandas...', delay: 1200 },
      { text: '📊 3 padrões importantes detectados', delay: 900 },
      { text: '📝 Relatório sendo gerado...', delay: 800 },
      { text: '📧 Enviando para team@company.com', delay: 700 },
      { text: '✅ Email enviado com sucesso', delay: 500 },
      { text: '🚀 API publicada: /email-processor', delay: 600 },
      { text: '\n✨ Processados 47 emails com sucesso', delay: 300, final: true }
    ],
    [
      { text: '📊 Analytics inicializando...', delay: 500 },
      { text: '🔗 Conectando ao banco de dados...', delay: 800 },
      { text: '📊 Carregando 1.2M registros de vendas', delay: 1000 },
      { text: '🐍 Processando dados com pandas...', delay: 1200 },
      { text: '📈 5 padrões comportamentais encontrados', delay: 800 },
      { text: '🎯 Calculando previsões estatísticas', delay: 1000 },
      { text: '📊 Criando dashboard automaticamente', delay: 900 },
      { text: '⚠️  2 anomalias detectadas nos dados', delay: 700 },
      { text: '💰 Vendas previstas: R$ 2.4M (+23%)', delay: 600 },
      { text: '\n✨ Dashboard atualizado com analytics', delay: 300, final: true }
    ],
    [
      { text: '📧 Campanha de Email iniciada...', delay: 500 },
      { text: '🎯 Segmentando 15.000 clientes...', delay: 800 },
      { text: '📊 Pandas criou 8 segmentos baseados em dados', delay: 1000 },
      { text: '✍️  Gerando conteúdo personalizado...', delay: 1200 },
      { text: '⏰ Otimizando horário de envio', delay: 800 },
      { text: '📧 Agendando emails automaticamente', delay: 900 },
      { text: '📊 Taxa de abertura prevista: 67%', delay: 700 },
      { text: '✅ Campanhas programadas', delay: 600 },
      { text: '\n✨ Campanha criada para 8 segmentos', delay: 300, final: true }
    ]
  ];

  // Limpar timeouts quando o componente desmontar
  useEffect(() => {
    return () => {
      typewriterTimeouts.current.forEach(timeout => clearTimeout(timeout));
    };
  }, []);

  // Auto-scroll do terminal
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [outputLines, currentLine]);

  // Simulação de typewriter effect
  const typewriterEffect = (text: string, callback?: () => void) => {
    let i = 0;
    const speed = 30;
    setCurrentLine('');
    
    const typeChar = () => {
      if (i < text.length) {
        setCurrentLine(prev => prev + text.charAt(i));
        i++;
        const timeout = setTimeout(typeChar, speed);
        typewriterTimeouts.current.push(timeout);
      } else {
        setTimeout(() => {
          setOutputLines(prev => [...prev, text]);
          setCurrentLine('');
          callback?.();
        }, 200);
      }
    };
    typeChar();
  };

  // Execução do código com simulação realística
  const executeCode = async () => {
    setIsRunning(true);
    setOutputLines([]);
    setCurrentLine('');
    setProgress(0);
    setExecutionStage('Inicializando...');
    
    const steps = executionSteps[activeTab];
    let completedSteps = 0;
    
    for (let i = 0; i < steps.length; i++) {
      const step = steps[i];
      setExecutionStage(step.text);
      
      await new Promise<void>((resolve) => {
        typewriterEffect(step.text, () => {
          completedSteps++;
          setProgress((completedSteps / steps.length) * 100);
          
          setTimeout(() => {
            if (step.final) {
              setExecutionStage('Concluído!');
              setTimeout(() => {
                setIsRunning(false);
                setProgress(0);
                setExecutionStage('');
              }, 1000);
            }
            resolve();
          }, step.delay);
        });
      });
      
      if (step.final) break;
    }
  };

  const runCode = () => {
    executeCode();
  };

  return (
    <div className="bg-slate-900 rounded-xl lg:rounded-2xl border border-slate-700 overflow-hidden shadow-2xl w-full max-w-full min-w-0">
      {/* IDE Header */}
      <div className="bg-slate-800 px-2 sm:px-3 lg:px-4 py-2 sm:py-3 border-b border-slate-700 min-w-0">
        <div className="flex items-center justify-between min-w-0">
          <div className="flex items-center space-x-1 sm:space-x-2 lg:space-x-3 min-w-0 flex-shrink">
            <div className="flex space-x-1 sm:space-x-2 flex-shrink-0">
              <div className="w-2 h-2 sm:w-3 sm:h-3 bg-red-500 rounded-full"></div>
              <div className="w-2 h-2 sm:w-3 sm:h-3 bg-yellow-500 rounded-full"></div>
              <div className="w-2 h-2 sm:w-3 sm:h-3 bg-green-500 rounded-full"></div>
            </div>
            <span className="text-slate-300 text-xs sm:text-sm font-medium truncate">NodePY IDE</span>
          </div>
          <div className="flex items-center space-x-2 flex-shrink-0">
            {/* Mobile Status Indicator */}
            <div className="sm:hidden flex items-center">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            </div>
            {/* Desktop Status */}
            <div className="hidden sm:flex items-center space-x-1 bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs whitespace-nowrap">
              <Cpu className="w-3 h-3" />
              <span className="hidden md:inline">NodePY Online</span>
              <span className="md:hidden">Online</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs - Mobile Optimized */}
      <div className="bg-slate-800 px-2 sm:px-3 lg:px-4 relative">
        <div className="flex space-x-0 sm:space-x-1 overflow-x-auto scrollbar-hide pb-0 scroll-smooth">
          {codeExamples.map((example, index) => (
            <button
              key={index}
              onClick={() => setActiveTab(index)}
              className={`
                flex-shrink-0 px-2 sm:px-3 lg:px-4 py-2 sm:py-3 text-xs sm:text-sm font-medium transition-all duration-300 border-b-2 mobile-ide-tab relative
                ${activeTab === index 
                  ? 'text-green-400 border-green-400 bg-slate-750' 
                  : 'text-slate-400 border-transparent hover:text-slate-300 hover:bg-slate-700/50'
                }
              `}
            >
              <span className="whitespace-nowrap">{example.filename}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Code Content */}
      <div className="bg-slate-950 p-2 sm:p-3 lg:p-4 min-h-[200px] sm:min-h-[280px] lg:min-h-[350px] relative w-full max-w-full">
        
        {/* Run Button e Status */}
        <div className="flex justify-between items-center mb-3 sm:mb-4">
          <div className="text-slate-400 text-xs sm:text-sm flex items-center space-x-2">
            <span>🐍</span>
            <span className="hidden sm:inline">Python Environment</span>
            <span className="sm:hidden">Python</span>
            {isRunning && (
              <div className="flex items-center space-x-2 ml-4">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-green-400 text-xs">{executionStage}</span>
              </div>
            )}
          </div>
          
          <Button
            onClick={runCode}
            disabled={isRunning}
            className="bg-green-600 hover:bg-green-700 text-white text-xs sm:text-sm px-3 sm:px-4 py-1 sm:py-2 rounded transition-all duration-300 disabled:opacity-50 flex items-center space-x-1 sm:space-x-2"
          >
            <Play className={`w-3 h-3 sm:w-4 sm:h-4 ${isRunning ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">{isRunning ? 'Executando...' : 'Run Code'}</span>
            <span className="sm:hidden">{isRunning ? '...' : 'Run'}</span>
          </Button>
        </div>
        
        {/* Progress Bar */}
        {isRunning && (
          <div className="mb-4">
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs text-slate-400">Progresso da Execução</span>
              <span className="text-xs text-green-400">{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-green-500 to-cyan-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* Code Block - Mobile Responsive */}
        <div className="bg-slate-950 rounded-lg p-2 sm:p-3 lg:p-4 mb-3 sm:mb-4 overflow-hidden border border-slate-800 w-full max-w-full">
          <div className="overflow-x-auto mobile-code-block max-h-[250px] sm:max-h-[350px] lg:max-h-[450px] overflow-y-auto w-full">
            <pre className="text-green-400 leading-relaxed font-mono text-xs sm:text-sm whitespace-pre w-full">
              <code className="block w-full">{codeExamples[activeTab].code}</code>
            </pre>
          </div>
        </div>
        
        {/* Terminal de Output Avançado */}
        {(isRunning || outputLines.length > 0) && (
          <div className="bg-slate-800 rounded-lg p-2 sm:p-3 lg:p-4 border border-slate-700 overflow-hidden w-full max-w-full">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <Terminal className="w-3 h-3 sm:w-4 sm:h-4 text-green-400" />
                <span className="text-green-400 text-xs sm:text-sm font-medium">NodePY Terminal</span>
                {isRunning && (
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-green-400 text-xs">Executando...</span>
                  </div>
                )}
              </div>
              <div className="flex items-center space-x-2">
                {!isRunning && outputLines.length > 0 && (
                  <CheckCircle className="w-3 h-3 text-green-500" />
                )}
                <span className="text-slate-400 text-xs">
                  {isRunning ? `Executando ${activeTab === 0 ? 'Email' : activeTab === 1 ? 'Analytics' : 'Campanha'}` : 'Concluído'}
                </span>
              </div>
            </div>
            
            <div 
              ref={terminalRef}
              className="overflow-x-auto mobile-code-block max-h-[180px] sm:max-h-[220px] overflow-y-auto w-full bg-slate-900 rounded p-2 border border-slate-700"
            >
              <div className="space-y-1">
                {outputLines.map((line, index) => (
                  <div 
                    key={index} 
                    className="text-green-400 font-mono text-xs sm:text-sm leading-relaxed animate-fade-in"
                    style={{ 
                      animationDelay: `${index * 0.1}s`,
                      opacity: line.includes('✨') ? '1' : '0.9' 
                    }}
                  >
                    {line}
                  </div>
                ))}
                {currentLine && (
                  <div className="text-green-400 font-mono text-xs sm:text-sm leading-relaxed">
                    {currentLine}
                    <span className="animate-pulse">▋</span>
                  </div>
                )}
              </div>
            </div>
            
            {/* Status Footer */}
            <div className="flex items-center justify-between mt-3 pt-2 border-t border-slate-700">
              <div className="flex items-center space-x-2 text-xs text-slate-400">
                <Zap className="w-3 h-3" />
                <span>Processamento em tempo real</span>
              </div>
              <div className="text-xs text-slate-400">
                {outputLines.length} linhas processadas
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default InteractiveIDE;

