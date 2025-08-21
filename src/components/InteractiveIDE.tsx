import { useState, useEffect } from 'react';
import { Play, Terminal, FileCode, Cpu } from 'lucide-react';

const InteractiveIDE = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [output, setOutput] = useState('');

  const codeExamples = [
    {
      filename: 'IA_Automacao.py',
      code: `# IA FluxFlow - Automação Inteligente
import fluxflow as ff
from datetime import datetime

# IA cria código automaticamente
@ff.ai_generate("Processa emails e envia relatórios")
def smart_email_processor():
    emails = ff.get_emails(filter="não lidos")
    
    # IA analisa conteúdo automaticamente
    insights = ff.ai.analyze(emails)
    
    # Gera relatório com IA
    report = ff.ai.create_report(insights)
    
    # Envia automaticamente
    ff.send_email(
        to="equipe@empresa.com",
        subject="Relatório IA - " + str(datetime.now()),
        body=report
    )
    
    return f"Processados {len(emails)} emails com IA"

# Execute com deploy automático
ff.deploy_api(smart_email_processor)`
    },
    {
      filename: 'Analytics_IA.py',
      code: `# Analytics com IA - FluxFlow
import fluxflow as ff
import pandas as pd

@ff.ai_optimize("Analisa vendas e prediz tendências")
def sales_ai_analytics():
    # IA conecta automaticamente com dados
    sales_data = ff.connect.database(
        query="SELECT * FROM vendas WHERE data >= '2024-01-01'"
    )
    
    # IA analisa padrões automaticamente
    patterns = ff.ai.detect_patterns(sales_data)
    
    # IA prediz próximos 30 dias
    predictions = ff.ai.predict_sales(
        data=sales_data,
        days_ahead=30,
        confidence=0.85
    )
    
    # Dashboard automático
    ff.create_dashboard({
        'title': 'Vendas IA Analytics',
        'charts': patterns.charts,
        'predictions': predictions,
        'alerts': patterns.anomalies
    })
    
    return "Dashboard IA atualizado com predições"

# IA otimiza automaticamente
ff.auto_optimize(sales_ai_analytics)`
    },
    {
      filename: 'Email_Smart.py',
      code: `# Email Marketing Inteligente - FluxFlow
import fluxflow as ff

@ff.ai_workflow("Campanha email personalizada com IA")
def smart_email_campaign():
    # IA segmenta clientes automaticamente
    customers = ff.get_customers()
    segments = ff.ai.smart_segmentation(
        data=customers,
        criteria="comportamento_compra"
    )
    
    for segment in segments:
        # IA gera conteúdo personalizado
        content = ff.ai.generate_email_content(
            audience=segment.profile,
            goal="aumentar_conversão",
            tone="amigável_profissional"
        )
        
        # IA escolhe melhor horário
        best_time = ff.ai.optimize_send_time(segment.timezone)
        
        # Agenda envio inteligente
        ff.schedule_email(
            recipients=segment.emails,
            subject=content.subject,
            body=content.html,
            send_at=best_time
        )
    
    return f"Campanha IA criada para {len(segments)} segmentos"

# IA monitora resultados automaticamente
ff.ai.monitor_performance(smart_email_campaign)`
    }
  ];

  const outputs = [
    `🤖 IA FluxFlow iniciada...
✅ Conectado à base de emails
🧠 Analisando 47 emails não lidos...
📊 IA detectou 3 padrões importantes
📧 Relatório gerado com insights IA
✅ Email enviado para equipe@empresa.com
🚀 API publicada: /smart-email-processor

Processados 47 emails com IA`,
    
    `🤖 IA Analytics iniciando...
🔗 Conectando ao banco de dados...
📈 Analisando 1.2M registros de vendas
🧠 IA detectou 5 padrões de comportamento
🎯 Predições geradas (85% confiança)
📊 Dashboard criado automaticamente
⚠️  2 anomalias detectadas pela IA

Dashboard IA atualizado com predições`,
    
    `🤖 IA Marketing iniciada...
👥 Segmentando 10.5K clientes...
🧠 IA criou 4 segmentos comportamentais
✍️  Gerando conteúdo personalizado...
⏰ IA otimizou horários de envio
📅 Campanhas agendadas automaticamente

Campanha IA criada para 4 segmentos`
  ];

  useEffect(() => {
    if (isRunning) {
      let index = 0;
      const lines = outputs[activeTab].split('\n');
      setOutput('');
      
      const interval = setInterval(() => {
        if (index < lines.length) {
          setOutput(prev => prev + (index > 0 ? '\n' : '') + lines[index]);
          index++;
        } else {
          setIsRunning(false);
          clearInterval(interval);
        }
      }, 400);
      
      return () => clearInterval(interval);
    }
  }, [isRunning, activeTab]);

  const runCode = () => {
    setIsRunning(true);
  };

  return (
    <div className="bg-slate-900 rounded-2xl border border-slate-700 overflow-hidden shadow-2xl">
      {/* IDE Header */}
      <div className="bg-slate-800 px-4 py-3 border-b border-slate-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            </div>
            <span className="text-slate-300 text-sm font-medium">FluxFlow IDE</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-1 bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs">
              <Cpu className="w-3 h-3" />
              <span>IA FluxFlow Online</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-slate-800 px-4">
        <div className="flex space-x-1">
          {codeExamples.map((example, index) => (
            <button
              key={index}
              onClick={() => setActiveTab(index)}
              className={`flex items-center space-x-2 px-4 py-2 text-sm transition-colors ${
                activeTab === index
                  ? 'bg-slate-900 text-white border-t-2 border-blue-400'
                  : 'text-slate-400 hover:text-slate-300'
              }`}
            >
              <FileCode className="w-4 h-4" />
              <span>{example.filename}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Code Editor */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-medium">{codeExamples[activeTab].filename}</h3>
          <button
            onClick={runCode}
            disabled={isRunning}
            className="flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all disabled:opacity-50"
          >
            <Play className="w-4 h-4" />
            <span>{isRunning ? 'Executando...' : 'Executar IA'}</span>
          </button>
        </div>

        <div className="bg-slate-950 rounded-lg p-4 mb-4 font-mono text-sm overflow-x-auto">
          <pre className="text-green-400 leading-relaxed">
            <code>{codeExamples[activeTab].code}</code>
          </pre>
        </div>

        {/* Terminal Output */}
        <div className="bg-black rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-3">
            <Terminal className="w-4 h-4 text-green-400" />
            <span className="text-green-400 text-sm">Terminal IA FluxFlow</span>
          </div>
          <div className="font-mono text-sm min-h-[120px]">
            <pre className="text-green-400 whitespace-pre-wrap leading-relaxed">
              {output || 'Clique em "Executar IA" para ver a mágica acontecer...'}
              {isRunning && <span className="animate-pulse">|</span>}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveIDE;