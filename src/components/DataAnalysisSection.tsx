import { BarChart3, PieChart, TrendingUp, Database, Lightbulb, Target } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const DataAnalysisSection = () => {
  const features = [
    {
      icon: BarChart3,
      title: 'Dashboards Interativos',
      description: 'Visualizações em tempo real com filtros avançados e drill-down capabilities.'
    },
    {
      icon: TrendingUp,
      title: 'Análise Preditiva',
      description: 'Modelos estatísticos que antecipam tendências e comportamentos futuros.'
    },
    {
      icon: Database,
      title: 'Big Data Processing',
      description: 'Processamento eficiente de grandes volumes de dados estruturados e não-estruturados.'
    },
    {
      icon: Lightbulb,
      title: 'Business Intelligence',
      description: 'Insights acionáveis que transformam dados em vantagem competitiva.'
    }
  ];

  const metrics = [
    { value: '500TB+', label: 'Dados Processados' },
    { value: '99.9%', label: 'Uptime Garantido' },
    { value: '<2s', label: 'Tempo de Resposta' },
    { value: '50+', label: 'Fontes de Dados' }
  ];

  return (
    <section id="analise-dados" className="py-24 bg-tech-gray text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 border border-primary rounded-full"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 border border-primary rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 border border-primary rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/20 text-primary text-sm font-medium mb-6">
            📊 Data-Driven Solutions
          </div>
          
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Análise de Desempenho e<br />
            <span className="gradient-text">Gestão de Resultados</span>
          </h2>
          
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Transformamos seus dados em insights estratégicos com dashboards inteligentes, 
            análise preditiva e relatórios automatizados para decisões mais rápidas e precisas.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <Card 
              key={feature.title} 
              className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/15 transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader className="pb-4">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-white/80 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Dashboard Mockup */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-16 border border-white/20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Chart Area */}
            <div className="lg:col-span-2">
              <div className="bg-white/10 rounded-lg p-6 mb-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2 text-primary" />
                  Performance Analytics
                </h3>
                
                {/* Simulated Chart */}
                <div className="h-48 bg-white/5 rounded-lg flex items-end justify-between p-4">
                  {[65, 80, 45, 90, 75, 85, 95].map((height, index) => (
                    <div 
                      key={index}
                      className="bg-primary rounded-t flex-1 mx-1 relative"
                      style={{ height: `${height}%` }}
                    >
                      <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs text-white/70">
                        {height}%
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Secondary Charts */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-white/80">Conversion Rate</span>
                    <span className="text-lg font-bold text-primary">24.7%</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <div className="bg-primary rounded-full h-2" style={{ width: '75%' }}></div>
                  </div>
                </div>
                
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-white/80">Efficiency</span>
                    <span className="text-lg font-bold text-primary">89.2%</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <div className="bg-primary rounded-full h-2" style={{ width: '89%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Metrics Sidebar */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <Target className="w-5 h-5 mr-2 text-primary" />
                Key Metrics
              </h3>
              
              {metrics.map((metric, index) => (
                <div key={metric.label} className="bg-white/10 rounded-lg p-4">
                  <div className="text-2xl font-bold text-primary mb-1">{metric.value}</div>
                  <div className="text-sm text-white/80">{metric.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="inline-flex flex-col sm:flex-row gap-4">
            <button className="btn-primary px-8 py-4 rounded-lg font-semibold text-white">
              Ver Demo Completa
            </button>
            <button className="border border-white/30 text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/10 transition-colors">
              Agendar Apresentação
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DataAnalysisSection;