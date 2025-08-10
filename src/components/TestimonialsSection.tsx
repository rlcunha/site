import { Star, Quote } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: 'Maria Silva',
      role: 'CEO',
      company: 'TechCorp Brasil',
      content: 'A Mibitech transformou completamente nossa operação. Em 6 meses, aumentamos nossa eficiência em 300% com as soluções de automação implementadas.',
      rating: 5,
      avatar: '👩‍💼'
    },
    {
      name: 'Carlos Rodrigues',
      role: 'CTO',
      company: 'InnovaTech',
      content: 'A migração para cloud foi perfeita. A equipe da Mibitech demonstrou expertise técnica excepcional e suporte 24/7 durante todo o processo.',
      rating: 5,
      avatar: '👨‍💻'
    },
    {
      name: 'Ana Costa',
      role: 'Diretora de Operações',
      company: 'LogiSmart',
      content: 'Os insights gerados pela IA implementada pela Mibitech nos ajudaram a tomar decisões estratégicas que resultaram em 40% de crescimento.',
      rating: 5,
      avatar: '👩‍🔬'
    }
  ];

  const partners = [
    'Microsoft Azure',
    'Amazon AWS',
    'Google Cloud',
    'IBM Watson',
    'Salesforce',
    'Oracle'
  ];

  return (
    <section id="consultoria" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            O que nossos <span className="gradient-text">clientes</span> dizem
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Histórias reais de transformação digital que geraram resultados 
            extraordinários para empresas de todos os portes.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={testimonial.name} 
              className="tech-card border-0 p-6 h-full relative overflow-hidden"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Quote Icon */}
              <div className="absolute top-4 right-4 opacity-10">
                <Quote size={40} className="text-primary" />
              </div>

              <CardContent className="p-0">
                {/* Rating */}
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} className="text-yellow-400 fill-current" />
                  ))}
                </div>

                {/* Content */}
                <blockquote className="text-muted-foreground mb-6 leading-relaxed">
                  "{testimonial.content}"
                </blockquote>

                {/* Author */}
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-2xl">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.role} • {testimonial.company}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Partners Section */}
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-8">Parceiros de Confiança</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {partners.map((partner, index) => (
              <div 
                key={partner} 
                className="text-muted-foreground font-medium hover:text-primary transition-colors duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {partner}
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-16 pt-16 border-t border-border">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">500+</div>
            <div className="text-muted-foreground">Projetos Concluídos</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">150+</div>
            <div className="text-muted-foreground">Clientes Ativos</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">24/7</div>
            <div className="text-muted-foreground">Suporte Técnico</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">98%</div>
            <div className="text-muted-foreground">Taxa de Sucesso</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;