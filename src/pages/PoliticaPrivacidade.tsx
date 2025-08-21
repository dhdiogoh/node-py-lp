import { Shield, FileText } from 'lucide-react';

const PoliticaPrivacidade = () => {
  return (
    <>
      {/* Header Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8">
              <Shield className="w-4 h-4 text-cyan-400" />
              <span className="text-white text-sm font-medium">Seus dados protegidos</span>
            </div>
            
            <h1 className="text-hero text-white mb-6">Política de Privacidade</h1>
            <p className="text-xl text-blue-100">
              Transparência total sobre como coletamos, usamos e protegemos seus dados
            </p>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="card-feature">
              <div className="flex items-center space-x-3 mb-8">
                <div className="bg-gradient-primary text-white p-3 rounded-xl">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-2xl font-semibold text-foreground">FluxFlow - Política de Privacidade</h2>
                  <p className="text-muted-foreground">Última atualização: Janeiro de 2024</p>
                </div>
              </div>

              <div className="prose prose-slate max-w-none space-y-8">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">1. Informações Gerais</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    A Eli Correa Sistemas Ltda., inscrita no CNPJ 59.387.507/0001-92, desenvolvedora da plataforma FluxFlow, 
                    está comprometida com a proteção da privacidade e dos dados pessoais de nossos usuários.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Esta Política de Privacidade descreve como coletamos, usamos, armazenamos e protegemos as informações 
                    pessoais fornecidas por você ao utilizar nossos serviços.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">2. Informações que Coletamos</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Coletamos as seguintes categorias de informações:
                  </p>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• <strong>Informações de cadastro:</strong> nome, email, telefone</li>
                    <li>• <strong>Informações de uso:</strong> dados sobre como você utiliza a plataforma</li>
                    <li>• <strong>Informações técnicas:</strong> endereço IP, tipo de navegador, sistema operacional</li>
                    <li>• <strong>Dados dos fluxos:</strong> automações criadas e suas configurações</li>
                    <li>• <strong>Logs de execução:</strong> registros de execução das automações</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">3. Como Usamos suas Informações</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Utilizamos suas informações para:
                  </p>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Fornecer e manter nossos serviços</li>
                    <li>• Processar suas solicitações e transações</li>
                    <li>• Enviar comunicações importantes sobre o serviço</li>
                    <li>• Melhorar nossos produtos e serviços</li>
                    <li>• Fornecer suporte técnico</li>
                    <li>• Detectar e prevenir fraudes</li>
                    <li>• Cumprir obrigações legais</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">4. Compartilhamento de Informações</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Não vendemos, alugamos ou compartilhamos suas informações pessoais com terceiros, exceto:
                  </p>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Com seu consentimento explícito</li>
                    <li>• Para cumprir obrigações legais</li>
                    <li>• Com prestadores de serviços que nos auxiliam (sob rigorosos acordos de confidencialidade)</li>
                    <li>• Em caso de fusão, aquisição ou venda de ativos (com notificação prévia)</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">5. Segurança dos Dados</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Implementamos medidas de segurança técnicas e administrativas para proteger suas informações:
                  </p>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Criptografia SSL/TLS para transmissão de dados</li>
                    <li>• Criptografia de dados em repouso</li>
                    <li>• Controles de acesso rigorosos</li>
                    <li>• Monitoramento contínuo de segurança</li>
                    <li>• Backups seguros e regulares</li>
                    <li>• Auditorias de segurança periódicas</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">6. Seus Direitos</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    De acordo com a LGPD, você tem os seguintes direitos:
                  </p>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• <strong>Acesso:</strong> solicitar informações sobre seus dados</li>
                    <li>• <strong>Correção:</strong> corrigir dados incompletos ou inexatos</li>
                    <li>• <strong>Exclusão:</strong> solicitar a exclusão de dados desnecessários</li>
                    <li>• <strong>Portabilidade:</strong> solicitar a transferência de seus dados</li>
                    <li>• <strong>Oposição:</strong> opor-se ao tratamento de seus dados</li>
                    <li>• <strong>Revogação:</strong> revogar consentimento a qualquer momento</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">7. Retenção de Dados</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Mantemos suas informações pelo tempo necessário para fornecer nossos serviços e cumprir 
                    obrigações legais. Dados de automações podem ser mantidos enquanto sua conta estiver ativa. 
                    Dados de logs são mantidos por até 2 anos para fins de segurança e melhoria do serviço.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">8. Cookies e Tecnologias Similares</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Utilizamos cookies e tecnologias similares para melhorar sua experiência, analisar o uso 
                    da plataforma e personalizar conteúdo. Você pode controlar o uso de cookies através das 
                    configurações do seu navegador.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">9. Alterações nesta Política</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Podemos atualizar esta Política de Privacidade periodicamente. Notificaremos sobre 
                    mudanças significativas por email ou através de aviso em nossa plataforma. 
                    O uso continuado dos serviços após as alterações constitui aceitação da nova política.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">10. Contato</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Para exercer seus direitos ou esclarecer dúvidas sobre esta política, entre em contato:
                  </p>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• <strong>Email:</strong> contato@fluxflow.com.br</li>
                    <li>• <strong>Discord:</strong> discord.gg/p4tsJKKagD</li>
                    <li>• <strong>Empresa:</strong> Eli Correa Sistemas Ltda.</li>
                    <li>• <strong>CNPJ:</strong> 59.387.507/0001-92</li>
                  </ul>
                </div>

                <div className="bg-surface p-6 rounded-xl border border-border mt-8">
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    <strong>Nota:</strong> Esta política está em conformidade com a Lei Geral de Proteção de Dados (LGPD) 
                    e outras leis aplicáveis de proteção de dados. Nosso compromisso é manter a transparência total 
                    sobre o tratamento de seus dados pessoais.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default PoliticaPrivacidade;