import { Cloud, Server, Cpu, BarChart3, Settings, Zap } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const ServicesSection = () => {
  const services = [
    {
      icon: Cloud,
      title: 'Transformação Digital',
      description: 'Migração completa para Cloud com estratégias personalizadas para ambientes híbridos e locais.',
      features: ['Migração Cloud', 'Infraestrutura Híbrida', 'Modernização de Sistemas']
    },
    {
      icon: Cpu,
      title: 'Agentes de IA',
      description: 'Implementação de inteligência artificial para otimizar processos e gerar insights estratégicos.',
      features: ['Machine Learning', 'Processamento de Linguagem', 'Análise Preditiva']
    },
    {
      icon: Settings,
      title: 'Automação de Processos',
      description: 'Automatize workflows complexos para maior eficiência e redução de erros operacionais.',
      features: ['RPA', 'Integração de Sistemas', 'Workflows Inteligentes']
    },
    {
      icon: BarChart3,
      title: 'Análise de Desempenho',
      description: 'Dashboards inteligentes e relatórios em tempo real para decisões estratégicas rápidas.',
      features: ['Business Intelligence', 'Dashboards Interativos', 'Relatórios Automatizados']
    },
    {
      icon: Server,
      title: 'Infraestrutura On-Premises',
      description: 'Soluções robustas para ambientes locais com máxima segurança e controle.',
      features: ['Servidores Dedicados', 'Rede Segura', 'Backup & Recovery']
    },
    {
      icon: Zap,
      title: 'Consultoria Estratégica',
      description: 'Planejamento personalizado para acelerar a inovação e o crescimento sustentável.',
      features: ['Diagnóstico Digital', 'Roadmap Tecnológico', 'Gestão de Mudanças']
    }
  ];

  return (
    <section id="solucoes" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Nossas <span className="gradient-text">Soluções</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Oferecemos um portfólio completo de tecnologias para impulsionar 
            sua transformação digital e acelerar o crescimento do seu negócio.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card 
              key={service.title} 
              className="tech-card border-0 p-6 h-full hover:tech-glow"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader className="pb-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;