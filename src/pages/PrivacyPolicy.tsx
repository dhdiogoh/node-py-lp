import { Shield, Lock, Eye, UserCheck, Globe, Mail } from 'lucide-react';

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-background py-16">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
            <Shield className="w-4 h-4" />
            <span className="font-medium text-sm">Privacy First</span>
          </div>
          
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Privacy Policy</h1>
            <p className="text-xl text-muted-foreground">
              Last updated: January 2024
            </p>
          </div>

          <div className="bg-card border border-border rounded-2xl p-8">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Eli Correa Sistemas Ltd., registered under CNPJ 59.387.507/0001-92, developer of the NodePY platform, 
              is committed to protecting your privacy and ensuring the security of your personal information. 
              This Privacy Policy explains how we collect, use, and protect your data.
            </p>
          </div>
        </div>

        <div className="space-y-12">
          {/* Information We Collect */}
          <section className="bg-card border border-border rounded-2xl p-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-primary/10 text-primary p-2 rounded-lg">
                <UserCheck className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-semibold text-foreground">Information We Collect</h2>
            </div>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium text-foreground mb-3">Account Information</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Email address for account creation and communication</li>
                  <li>• Username and profile information you provide</li>
                  <li>• Authentication data to secure your account</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-medium text-foreground mb-3">Usage Data</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Automations you create and their performance metrics</li>
                  <li>• API calls and webhook usage statistics</li>
                  <li>• Platform interaction logs for improvement purposes</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-medium text-foreground mb-3">Technical Information</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• IP address and browser information</li>
                  <li>• Device type and operating system</li>
                  <li>• Cookies for session management and preferences</li>
                </ul>
              </div>
            </div>
          </section>

          {/* How We Use Information */}
          <section className="bg-card border border-border rounded-2xl p-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-green-500/10 text-green-600 p-2 rounded-lg">
                <Eye className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-semibold text-foreground">How We Use Your Information</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-medium text-foreground mb-3">Platform Operation</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Provide and maintain NodePY services</li>
                  <li>• Process your automations and API requests</li>
                  <li>• Ensure platform security and performance</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-medium text-foreground mb-3">Communication</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Send important service updates</li>
                  <li>• Respond to your support requests</li>
                  <li>• Share relevant feature announcements</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Data Protection */}
          <section className="bg-card border border-border rounded-2xl p-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-blue-500/10 text-blue-600 p-2 rounded-lg">
                <Lock className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-semibold text-foreground">Data Protection</h2>
            </div>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium text-foreground mb-3">Security Measures</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• End-to-end encryption for sensitive data</li>
                  <li>• Regular security audits and updates</li>
                  <li>• Access controls and authentication systems</li>
                  <li>• Secure data centers with monitoring</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-medium text-foreground mb-3">Data Retention</h3>
                <p className="text-muted-foreground">
                  We retain your data only as long as necessary to provide services or as required by law. 
                  You can request data deletion at any time through your account settings or by contacting our support.
                </p>
              </div>
            </div>
          </section>

          {/* Your Rights */}
          <section className="bg-card border border-border rounded-2xl p-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-purple-500/10 text-purple-600 p-2 rounded-lg">
                <Shield className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-semibold text-foreground">Your Rights</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-medium text-foreground mb-3">Access & Control</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Access your personal data</li>
                  <li>• Correct inaccurate information</li>
                  <li>• Delete your account and data</li>
                  <li>• Export your automation data</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-medium text-foreground mb-3">Privacy Controls</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Opt-out of marketing communications</li>
                  <li>• Adjust privacy settings</li>
                  <li>• Control data sharing preferences</li>
                  <li>• Request data portability</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Third-Party Services */}
          <section className="bg-card border border-border rounded-2xl p-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-orange-500/10 text-orange-600 p-2 rounded-lg">
                <Globe className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-semibold text-foreground">Third-Party Services</h2>
            </div>
            
            <div className="space-y-4">
              <p className="text-muted-foreground">
                NodePY may integrate with third-party services to provide enhanced functionality. 
                We carefully select partners who maintain high privacy standards.
              </p>
              
              <div className="bg-muted/20 rounded-lg p-4">
                <h3 className="text-lg font-medium text-foreground mb-2">Integration Partners</h3>
                <ul className="space-y-1 text-muted-foreground">
                  <li>• Authentication providers (for secure login)</li>
                  <li>• Cloud hosting services (for platform operation)</li>
                  <li>• Analytics tools (for service improvement)</li>
                  <li>• External APIs (as configured by you)</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Cookies */}
          <section className="bg-card border border-border rounded-2xl p-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-cyan-500/10 text-cyan-600 p-2 rounded-lg">
                <Eye className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-semibold text-foreground">Cookies and Tracking</h2>
            </div>
            
            <div className="space-y-4">
              <p className="text-muted-foreground">
                We use cookies and similar technologies to enhance your experience, maintain sessions, 
                and understand how you use our platform.
              </p>
              
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-muted/20 rounded-lg p-4">
                  <h4 className="font-medium text-foreground mb-2">Essential</h4>
                  <p className="text-sm text-muted-foreground">Required for platform operation</p>
                </div>
                <div className="bg-muted/20 rounded-lg p-4">
                  <h4 className="font-medium text-foreground mb-2">Functional</h4>
                  <p className="text-sm text-muted-foreground">Remember your preferences</p>
                </div>
                <div className="bg-muted/20 rounded-lg p-4">
                  <h4 className="font-medium text-foreground mb-2">Analytics</h4>
                  <p className="text-sm text-muted-foreground">Help us improve the service</p>
                </div>
              </div>
            </div>
          </section>

          {/* Contact */}
          <section className="bg-gradient-primary rounded-2xl p-8 text-center text-white">
            <div className="inline-flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-full mb-6">
              <Mail className="w-4 h-4" />
              <span className="font-medium text-sm">Privacy Questions</span>
            </div>
            
            <h2 className="text-2xl font-semibold mb-4">Questions About Privacy?</h2>
            <p className="text-white/90 mb-6">
              If you have any questions about this Privacy Policy or how we handle your data, 
              please don't hesitate to contact us.
            </p>
            
            <div className="space-y-2">
              <p className="font-medium">Contact Information:</p>
              <div className="space-y-1 text-white/90">
                <p>• <strong>Email:</strong> contact@nodepy.com.br</p>
                <p>• <strong>Company:</strong> Eli Correa Sistemas Ltd.</p>
                <p>• <strong>CNPJ:</strong> 59.387.507/0001-92</p>
              </div>
            </div>
          </section>

          {/* Updates */}
          <section className="bg-card border border-border rounded-2xl p-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">Policy Updates</h2>
            <p className="text-muted-foreground">
              We may update this Privacy Policy from time to time. We will notify you of any material changes 
              by email or through the platform. Your continued use of NodePY after changes take effect 
              constitutes acceptance of the updated policy.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
