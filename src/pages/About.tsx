import { Building2, Target, Eye, Heart, Users, BarChart3, Clock, Award } from 'lucide-react';

const About = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8">
              <Building2 className="w-4 h-4 text-cyan-400" />
              <span className="text-white text-sm font-medium">CNPJ: 59.387.507/0001-92</span>
            </div>
            
            <h1 className="text-hero text-white mb-6">
              Developed by{' '}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Eli Correa Sistemas
              </span>
            </h1>
            
            <p className="text-xl text-blue-100 leading-relaxed">
              NodePY is a product of Eli Correa Sistemas. We combine years of experience 
              in business automation with artificial intelligence to create solutions that actually work.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-section mb-6">Our Mission</h2>
                <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                  We believe automation shouldn't be complicated. Our goal is to democratize 
                  access to advanced Python automation tools, making AI-powered workflows 
                  accessible to everyone.
                </p>
                
                <div className="space-y-6">
                  {[
                    {
                      icon: Target,
                      title: 'Accessibility',
                      description: 'Advanced automation tools should be available to everyone, not just large corporations.'
                    },
                    {
                      icon: Heart,
                      title: 'Community',
                      description: 'Building a supportive community where developers help each other grow and succeed.'
                    },
                    {
                      icon: Eye,
                      title: 'Innovation',
                      description: 'Constantly pushing the boundaries of what\'s possible with AI-powered automation.'
                    }
                  ].map((item, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="bg-primary/10 text-primary p-2 rounded-lg flex-shrink-0">
                        <item.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                        <p className="text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="bg-gradient-card rounded-2xl p-8 border border-border">
                <div className="space-y-8">
                  <div className="text-center">
                    <div className="inline-flex items-center space-x-2 bg-green-500/10 text-green-600 px-4 py-2 rounded-full mb-4">
                      <Building2 className="w-4 h-4" />
                      <span className="font-medium text-sm">Established Company</span>
                    </div>
                    <h3 className="text-2xl font-bold text-foreground">Eli Correa Sistemas Ltd.</h3>
                    <p className="text-muted-foreground">CNPJ: 59.387.507/0001-92</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="bg-primary/5 rounded-xl p-4">
                      <div className="text-2xl font-bold text-primary mb-1">5+</div>
                      <div className="text-sm text-muted-foreground">Years Experience</div>
                    </div>
                    <div className="bg-primary/5 rounded-xl p-4">
                      <div className="text-2xl font-bold text-primary mb-1">100+</div>
                      <div className="text-sm text-muted-foreground">Projects Delivered</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why We Created NodePY */}
      <section className="py-20 bg-surface">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-section mb-6">Why Did We Create NodePY?</h2>
            <div className="prose prose-lg text-muted-foreground">
              <p className="text-xl leading-relaxed mb-8">
                After years of working with business automation, we noticed a pattern: 
                existing tools were either too simple for complex tasks or too complicated for most users.
              </p>
              
              <p className="text-lg leading-relaxed mb-8">
                NodePY represents our vision of the future: intelligent and accessible automation, 
                where artificial intelligence helps you build robust solutions without the typical complexity.
              </p>

              <div className="grid md:grid-cols-2 gap-8">
                {[
                  {
                    icon: Users,
                    title: 'For Everyone',
                    description: 'From beginners to experts, NodePY adapts to your skill level and grows with you.'
                  },
                  {
                    icon: Clock,
                    title: 'Save Time',
                    description: 'Stop writing boilerplate code. Let AI handle the repetitive parts while you focus on logic.'
                  },
                  {
                    icon: BarChart3,
                    title: 'Real Results',
                    description: 'Built based on real business needs, not theoretical concepts. It works because we\'ve been there.'
                  },
                  {
                    icon: Award,
                    title: 'Quality First',
                    description: 'Every feature is carefully designed and tested. We use NodePY internally for our own projects.'
                  }
                ].map((item, index) => (
                  <div key={index} className="bg-card border border-border rounded-xl p-6">
                    <div className="bg-primary/10 text-primary p-3 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
                      <item.icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Values */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-section mb-6">Our Values</h2>
              <p className="text-xl text-muted-foreground">
                The principles that guide every decision we make
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: 'Transparency',
                  description: 'We believe in open communication, clear pricing, and honest feedback. No hidden surprises.',
                  icon: Eye
                },
                {
                  title: 'Community First',
                  description: 'Our community drives our decisions. We listen, learn, and build based on real user needs.',
                  icon: Users
                },
                {
                  title: 'Continuous Innovation',
                  description: 'We never stop improving. Each day brings new features, optimizations, and possibilities.',
                  icon: Target
                }
              ].map((value, index) => (
                <div key={index} className="text-center">
                  <div className="bg-gradient-primary text-white p-4 rounded-2xl w-16 h-16 flex items-center justify-center mx-auto mb-6">
                    <value.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Want to Know More?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              We're always happy to chat about automation, AI, and the future of development
            </p>
            <a
              href="mailto:contact@nodepy.com.br"
              className="btn-hero text-lg"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
