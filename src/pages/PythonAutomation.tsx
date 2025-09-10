import { Brain, Code, Zap, ArrowRight, CheckCircle, Lightbulb } from 'lucide-react';
import InteractiveIDE from '@/components/InteractiveIDE';
import { config } from '@/config/environment';

const PythonAutomation = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-hero overflow-hidden overflow-x-prevent">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center overflow-hidden">
            <div className="space-y-4 sm:space-y-6 lg:space-y-8 text-center lg:text-left order-2 lg:order-1 w-full max-w-full">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight">
                Supercharge your{' '}
                <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  n8n
                </span>{' '}
                with Python
              </h1>
              <p className="text-sm sm:text-base lg:text-xl text-blue-100 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                The most robust Python IDE for automation. Execute advanced code, process complex data 
                and extend n8n capabilities with powerful Python libraries.
              </p>
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-3 sm:px-4 py-2 w-fit mx-auto lg:mx-0">
                <Brain className="w-3 h-3 sm:w-4 sm:h-4 text-cyan-400" />
                <span className="text-white text-xs sm:text-sm font-medium">HTTP Request → NodePY → Result</span>
              </div>
            </div>
            <div className="animate-slide-up order-1 lg:order-2 w-full max-w-full overflow-hidden">
              <div className="w-full max-w-full">
                <InteractiveIDE />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-section mb-6">How to Integrate with n8n</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Connect your n8n workflow with NodePY using HTTP Request Node
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                number: '1',
                title: 'HTTP Request in n8n',
                description: 'Set up an HTTP Request Node in your workflow to send data to NodePY',
                icon: Lightbulb,
                color: 'from-blue-500 to-purple-600'
              },
              {
                number: '2',
                title: 'Process with Python',
                description: 'NodePY receives data and processes it with pandas, requests, numpy and +200 libraries',
                icon: Brain,
                color: 'from-purple-500 to-pink-600'
              },
              {
                number: '3',
                title: 'Return Results',
                description: 'Processed data returns to n8n to continue the enriched workflow',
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

          {/* Exemplo Prático */}
          <div className="max-w-5xl mx-auto mt-16">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-foreground mb-4">Practical Example: n8n + NodePY</h3>
              <p className="text-muted-foreground">
                See how n8n sends data and NodePY processes it with robust Python
              </p>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-8">
              {/* n8n Side */}
              <div className="space-y-4">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-semibold text-blue-800 mb-2">🔵 In n8n: HTTP Request Node</h4>
                  <div className="bg-slate-900 rounded p-3 overflow-x-auto">
                    <pre className="text-green-400 text-xs">
{`POST https://webhook.nodepy.com.br/analyze
{
  "customers": [
    {"name": "João", "sales": 15000},
    {"name": "Maria", "sales": 22000}
  ]
}`}
                    </pre>
                  </div>
                </div>
              </div>

              {/* NodePY Side */}
              <div className="space-y-4">
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                  <h4 className="font-semibold text-purple-800 mb-2">🟣 In NodePY: Python Processing</h4>
                  <div className="bg-slate-900 rounded p-3 overflow-x-auto">
                    <pre className="text-green-400 text-xs">
{`import pandas as pd
import numpy as np

# Process with pandas (doesn't exist in n8n!)
df = pd.DataFrame(data['customers'])
df['performance'] = df['sales'].apply(
  lambda x: 'High' if x > 20000 else 'Medium'
)

# Generate automatic insights
insights = {
  "avg_sales": df['sales'].mean(),
  "top_performer": df.loc[df['sales'].idxmax()]['name']
}

return {
  "processed": df.to_dict('records'),
  "insights": insights
}`}
                    </pre>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center mt-8">
              <div className="inline-flex items-center space-x-3 bg-green-50 border border-green-200 rounded-lg px-6 py-3">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="text-green-800 font-medium">
                  Result: n8n receives processed data + insights
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-surface">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-section mb-6">Why NodePY &gt; n8n Python Node</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Compare what you can do in NodePY vs. n8n limitations
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {[
              {
                icon: Brain,
                title: 'Advanced Python Environment',
                description: 'Complete development environment with code templates and optimizations for automation workflows.',
                features: [
                  'Pre-built code templates',
                  'Automatic code optimization',
                  'Smart error handling',
                  'Performance monitoring'
                ]
              },
              {
                icon: Code,
                title: 'Complete Native Python',
                description: 'Use all the power of Python: pandas, requests, numpy, sklearn and thousands of libraries.',
                features: [
                  'All Python libraries',
                  'Advanced data manipulation',
                  'Integrated Machine Learning',
                  'Unlimited APIs and integrations'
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
            <h2 className="text-section mb-6">Real Use Cases</h2>
            <p className="text-xl text-muted-foreground">
              See practical examples of Python automations
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Sales Data Analysis',
                description: 'Analyze sales data with pandas, detect patterns and generate reports',
                code: 'df.groupby("region").sum().plot(kind="bar")'
              },
              {
                title: 'Email Marketing Automation',
                description: 'Segment customers and generate personalized email campaigns',
                code: 'send_emails(segment_customers(data, criteria))'
              },
              {
                title: 'Document Processing',
                description: 'Extract data from PDFs, CSVs and documents with Python libraries',
                code: 'PyPDF2.extract_text(pdf_file)'
              },
              {
                title: 'API Integration',
                description: 'Connect with external APIs and process responses automatically',
                code: 'requests.post(api_url, data=payload)'
              },
              {
                title: 'Data Validation',
                description: 'Monitor data quality and detect anomalies in datasets',
                code: 'validate_data(df, rules=validation_rules)'
              },
              {
                title: 'Process Automation',
                description: 'Automate repetitive tasks and workflow optimizations',
                code: 'automate_process(data, steps=workflow)'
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
              Ready to Create with Python?
            </h2>
            <p className="text-xl text-blue-100">
              Start for free and discover how Python can supercharge your automations
            </p>
            <a
              href={config.AUTH.REGISTER}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hero text-lg mt-8 inline-block"
            >
              Try Python Automation for Free
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default PythonAutomation;