import { Brain, Workflow, TrendingUp, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';

const AIAutomationSection = () => {
  const benefits = [
    {
      icon: Brain,
      title: 'Inteligência Artificial Aplicada',
      description: 'Algoritmos avançados que aprendem com seus dados para otimizar processos e antecipar tendências.'
    },
    {
      icon: Workflow,
      title: 'Automação Inteligente',
      description: 'Workflows automatizados que se adaptam e melhoram continuamente, reduzindo trabalho manual.'
    },
    {
      icon: TrendingUp,
      title: 'Insights Estratégicos',
      description: 'Análises preditivas que transformam dados em decisões estratégicas para o seu negócio.'
    },
    {
      icon: Shield,
      title: 'Segurança Avançada',
      description: 'Proteção multicamada com monitoramento inteligente e detecção proativa de ameaças.'
    }
  ];

  return (
    <section id="ia-automacao" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              🤖 Tecnologia de Ponta
            </div>
            
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              <span className="gradient-text">IA & Automação</span><br />
              para o Futuro dos Negócios
            </h2>
            
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Implementamos soluções de inteligência artificial e automação que revolucionam 
              a forma como sua empresa opera, oferecendo eficiência, precisão e insights 
              estratégicos para decisões mais inteligentes.
            </p>

            <div className="space-y-6 mb-8">
              {benefits.map((benefit, index) => (
                <div key={benefit.title} className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <benefit.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">{benefit.title}</h3>
                    <p className="text-muted-foreground">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="lg">
                Conhecer Soluções de IA
              </Button>
              <Button variant="outline" size="lg">
                Ver Cases de Sucesso
              </Button>
            </div>
          </div>

          {/* Visual Element */}
          <div className="relative">
            <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-3xl p-8 relative overflow-hidden">
              {/* Animated Elements */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-background/80 backdrop-blur-sm rounded-lg p-4 tech-card">
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="w-2 h-2 rounded-full bg-success animate-pulse"></div>
                    <span className="text-sm font-medium">ML Model Active</span>
                  </div>
                  <div className="text-2xl font-bold text-primary">98.7%</div>
                  <div className="text-sm text-muted-foreground">Accuracy Rate</div>
                </div>
                
                <div className="bg-background/80 backdrop-blur-sm rounded-lg p-4 tech-card">
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                    <span className="text-sm font-medium">Automation</span>
                  </div>
                  <div className="text-2xl font-bold text-primary">24/7</div>
                  <div className="text-sm text-muted-foreground">Monitoring</div>
                </div>
              </div>

              <div className="bg-background/80 backdrop-blur-sm rounded-lg p-4 tech-card">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Process Efficiency</span>
                  <span className="text-sm text-primary">+340%</span>
                </div>
                <div className="w-full bg-tech-gray-light rounded-full h-2">
                  <div className="bg-primary rounded-full h-2" style={{ width: '85%' }}></div>
                </div>
              </div>

              {/* Floating elements */}
              <div className="absolute top-4 right-4 w-16 h-16 rounded-full bg-primary/20 animate-pulse"></div>
              <div className="absolute bottom-4 left-4 w-12 h-12 rounded-full bg-primary/10 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIAutomationSection;