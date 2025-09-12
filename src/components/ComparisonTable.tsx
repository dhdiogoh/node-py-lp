import { Zap } from 'lucide-react';
import { config } from '@/config/environment';

const ComparisonTable = () => {
  const pricingComparison = [
    {
      scenario: '20-step Workflow',
      zapier: '$19.80',
      n8n: '$20.00',
      nodepy: '$0.004',
      details: 'Zapier/n8n charge per step, NodePY charges per execution'
    },
    {
      scenario: '50-step Workflow',
      zapier: '$49.50',
      n8n: '$50.00', 
      nodepy: '$0.004',
      details: 'More steps = exponentially more expensive elsewhere'
    },
    {
      scenario: '100-step Workflow',
      zapier: '$99.00',
      n8n: '$100.00',
      nodepy: '$0.004',
      details: 'Complex workflows become cost-prohibitive with per-step pricing'
    }
  ];

  return (
    <div className="py-20 bg-gradient-to-br from-slate-900 to-slate-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-6 font-mono">
            Stop Paying for Every Single Step
          </h2>
          <p className="text-xl text-blue-100 max-w-4xl mx-auto mb-8">
            One workflow = one execution. No matter the steps.
          </p>
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-green-400 to-blue-500 text-white px-6 py-3 rounded-full font-mono font-bold">
            <span>💡</span>
            <span>The bigger your workflow, the more you save</span>
          </div>
        </div>

        <div className="max-w-5xl mx-auto overflow-x-auto">
          <table className="w-full border-collapse bg-slate-800/50 backdrop-blur-sm rounded-2xl overflow-hidden shadow-2xl border border-slate-700">
            <thead>
              <tr className="bg-gradient-to-r from-slate-700 to-slate-600">
                <th className="p-6 text-left font-bold text-lg text-white font-mono">Workflow Complexity</th>
                <th className="p-6 text-center font-bold text-lg text-white font-mono">Zapier</th>
                <th className="p-6 text-center font-bold text-lg text-white font-mono">n8n Cloud</th>
                <th className="p-6 text-center font-bold text-lg">
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
                      <Zap className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-white font-mono">NodePY</span>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {pricingComparison.map((comparison, index) => (
                <tr key={index} className="border-t border-slate-600/50">
                  <td className="p-6">
                    <div>
                      <div className="font-semibold text-white font-mono">{comparison.scenario}</div>
                      <div className="text-sm text-slate-300 mt-1">{comparison.details}</div>
                    </div>
                  </td>
                  <td className="p-6 text-center">
                    <div className="bg-red-900/30 border border-red-500/30 rounded-lg p-3">
                      <div className="text-xl font-bold text-red-400 font-mono">{comparison.zapier}</div>
                      <div className="text-xs text-red-300">per execution</div>
                    </div>
                  </td>
                  <td className="p-6 text-center">
                    <div className="bg-orange-900/30 border border-orange-500/30 rounded-lg p-3">
                      <div className="text-xl font-bold text-orange-400 font-mono">{comparison.n8n}</div>
                      <div className="text-xs text-orange-300">per execution</div>
                    </div>
                  </td>
                  <td className="p-6 text-center">
                    <div className="bg-gradient-to-r from-green-900/50 to-blue-900/50 border border-green-400/30 rounded-lg p-3">
                      <div className="text-xl font-bold text-green-400 font-mono">{comparison.nodepy}</div>
                      <div className="text-xs text-green-300">per execution</div>
                      <div className="text-xs text-blue-300 font-bold">🎯 SAME PRICE!</div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="text-center mt-12">
          <div className="bg-gradient-to-r from-green-900/30 to-blue-900/30 border border-green-400/30 rounded-2xl p-8 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4 font-mono">The NodePY Advantage</h3>
            <p className="text-lg text-blue-100 mb-6">
              While others charge you for every single action in your workflow, NodePY charges you once per complete execution. 
              Build complex, powerful automations without worrying about exploding costs.
            </p>
            <div className="flex items-center justify-center space-x-8 text-sm">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400 font-mono">1 Workflow</div>
                <div className="text-blue-200">=</div>
                <div className="text-2xl font-bold text-green-400 font-mono">1 Execution</div>
              </div>
              <div className="text-4xl text-blue-400">→</div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-400 font-mono">1 Price</div>
                <div className="text-blue-200">No matter how many steps</div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-primary rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Ready to Save on Complex Automations?</h3>
            <p className="text-white/90 mb-8 max-w-2xl mx-auto">
              Start building workflows without worrying about per-step costs
            </p>
            <a
              href={config.AUTH.REGISTER}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-3 bg-white text-primary font-semibold px-8 py-4 rounded-xl text-lg hover:scale-105 transition-all duration-300"
            >
              <span>Start Free Now</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComparisonTable;