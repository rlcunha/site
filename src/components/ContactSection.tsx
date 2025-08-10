import { Mail, Phone, MessageCircle, MapPin, Send, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

const ContactSection = () => {
  const contactMethods = [
    {
      icon: Mail,
      title: 'Email',
      value: 'contato@mibitech.com.br',
      description: 'Resposta em até 2 horas'
    },
    {
      icon: Phone,
      title: 'Telefone',
      value: '+55 (11) 9 9857-1355',
      description: 'Seg-Sex: 8h às 18h'
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      value: '+55 (11) 9 9857-1355',
      description: 'Atendimento imediato'
    },
    {
      icon: MapPin,
      title: 'Endereço',
      value: 'Praça Raul Leme, 6 - Centro - Bragança Paulista, SP - Brasil',
      description: 'Atendimento presencial'
    }
  ];

  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(null);
    setError(null);
    if (!formRef.current) return;
    emailjs
      .sendForm(
        'service_16zgi94',
        'template_0yjimlv',
        formRef.current,
        'iU81fbh04QhxdoaEg'
      )
      .then(
        () => {
          setSuccess('Solicitação enviada com sucesso!');
          setLoading(false);
          formRef.current?.reset();
        },
        (err) => {
          setError('Erro ao enviar. Tente novamente.');
          setLoading(false);
        }
      );
  };

  return (
    <section id="contato" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Vamos <span className="gradient-text">conversar</span>?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Entre em contato conosco e descubra como podemos acelerar 
            a transformação digital da sua empresa.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div>
            <div className="mb-8">
              <h3 className="text-2xl font-bold mb-4">Entre em Contato</h3>
              <p className="text-muted-foreground leading-relaxed">
                Nossa equipe de especialistas está pronta para discutir suas necessidades 
                e apresentar soluções personalizadas para o seu negócio.
              </p>
            </div>

            {/* Contact Methods */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {contactMethods.map((method, index) => (
                <Card 
                  key={method.title} 
                  className="tech-card border-0 p-4 hover:tech-glow cursor-pointer"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-0">
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <method.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">{method.title}</h4>
                        <p className="text-primary font-medium mb-1">{method.value}</p>
                        <p className="text-sm text-muted-foreground">{method.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Business Hours */}
            <Card className="tech-card border-0 p-6">
              <CardHeader className="p-0 mb-4">
                <CardTitle className="flex items-center text-lg">
                  <Clock className="w-5 h-5 mr-2 text-primary" />
                  Horário de Atendimento
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0 space-y-2">
                <div className="flex justify-between">
                  <span>Segunda - Sexta:</span>
                  <span className="font-medium">8:00 - 18:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Sábado:</span>
                  <span className="font-medium">9:00 - 13:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Domingo:</span>
                  <span className="text-muted-foreground">Fechado</span>
                </div>
                <div className="pt-2 border-t border-border">
                  <p className="text-sm text-primary font-medium">
                    * Suporte de emergência 24/7 para clientes
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="tech-card border-0 p-8">
            <CardHeader className="p-0 mb-6">
              <CardTitle className="text-2xl">Solicitar Consultoria</CardTitle>
              <p className="text-muted-foreground">
                Preencha o formulário e entraremos em contato em até 2 horas.
              </p>
            </CardHeader>

            <CardContent className="p-0">
              <form className="space-y-6" ref={formRef} onSubmit={handleSendEmail}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Nome *</label>
                    <Input 
                      name="user_name"
                      placeholder="Seu nome completo"
                      className="border-border focus:border-primary"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Empresa *</label>
                    <Input 
                      name="user_company"
                      placeholder="Nome da sua empresa"
                      className="border-border focus:border-primary"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Email *</label>
                    <Input 
                      name="user_email"
                      type="email"
                      placeholder="mibitechsolucoes@gmail.com"
                      className="border-border focus:border-primary"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Telefone</label>
                    <Input 
                      name="user_phone"
                      placeholder="+55 (11) 99857-1355"
                      className="border-border focus:border-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Interesse em:</label>
                  <select name="user_interest" className="w-full px-3 py-2 border border-border rounded-md focus:border-primary focus:outline-none bg-background">
                    <option value="">Selecione uma opção</option>
                    <option>Transformação Digital</option>
                    <option>Inteligência Artificial</option>
                    <option>Automação de Processos</option>
                    <option>Análise de Dados</option>
                    <option>Migração para Cloud</option>
                    <option>Consultoria Estratégica</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Mensagem</label>
                  <Textarea 
                    name="message"
                    placeholder="Conte-nos sobre seu projeto e necessidades..."
                    rows={4}
                    className="border-border focus:border-primary resize-none"
                  />
                </div>


                <Button 
                  variant="hero" 
                  size="lg" 
                  className="w-full"
                  type="submit"
                  disabled={loading}
                >
                  <Send className="w-4 h-4 mr-2" />
                  {loading ? 'Enviando...' : 'Enviar Solicitação'}
                </Button>

                {success && (
                  <p className="text-green-600 text-center text-sm">{success}</p>
                )}
                {error && (
                  <p className="text-red-600 text-center text-sm">{error}</p>
                )}

                <p className="text-xs text-muted-foreground text-center">
                  Ao enviar este formulário, você concorda com nossa política de privacidade.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
