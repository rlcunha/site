import { Mail, Phone, MessageCircle, Linkedin, Twitter, Instagram, Youtube } from 'lucide-react';
import logo from '@/assets/mibitech-logo.png';

const Footer = () => {
  const quickLinks = [
    { name: 'Sobre Nós', href: '#sobre' },
    { name: 'Soluções', href: '#solucoes' },
    { name: 'Cases de Sucesso', href: '#cases' },
    { name: 'Blog', href: '#blog' },
    { name: 'Carreiras', href: '#carreiras' }
  ];

  const services = [
    { name: 'Transformação Digital', href: '#transformacao' },
    { name: 'Inteligência Artificial', href: '#ia' },
    { name: 'Automação de Processos', href: '#automacao' },
    { name: 'Cloud Computing', href: '#cloud' },
    { name: 'Análise de Dados', href: '#dados' }
  ];

  const socialLinks = [
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Youtube, href: '#', label: 'YouTube' }
  ];

  return (
    <footer className="bg-tech-gray text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <img src={logo} alt="Mibitech" className="h-8 w-8" />
              <span className="text-xl font-bold">Mibitech</span>
            </div>
            
            <p className="text-white/80 mb-6 leading-relaxed">
              Especialistas em soluções digitais inovadoras para acelerar 
              a transformação digital da sua empresa.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail size={16} className="text-primary" />
                <span className="text-sm">contato@mibitech.com.br</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={16} className="text-primary" />
                <span className="text-sm">+55 (11) 9 9999-9999</span>
              </div>
              <div className="flex items-center space-x-3">
                <MessageCircle size={16} className="text-primary" />
                <span className="text-sm">WhatsApp: +55 (11) 9 9999-9999</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Links Rápidos</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-white/80 hover:text-primary transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Nossos Serviços</h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.name}>
                  <a 
                    href={service.href}
                    className="text-white/80 hover:text-primary transition-colors duration-200 text-sm"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & Social */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Fique Conectado</h3>
            
            {/* Newsletter */}
            <div className="mb-6">
              <p className="text-white/80 text-sm mb-4">
                Receba insights e novidades sobre tecnologia
              </p>
              <div className="flex flex-col sm:flex-row gap-2">
                <input 
                  type="email" 
                  placeholder="Seu email"
                  className="px-3 py-2 bg-white/10 border border-white/20 rounded text-sm text-white placeholder-white/60 focus:outline-none focus:border-primary flex-1"
                />
                <button className="btn-primary px-4 py-2 text-sm font-medium rounded whitespace-nowrap">
                  Inscrever
                </button>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <p className="text-sm text-white/80 mb-4">Siga-nos nas redes sociais</p>
              <div className="flex space-x-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all duration-200"
                    aria-label={social.label}
                  >
                    <social.icon size={18} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-sm text-white/80">
              © 2024 Mibitech. Todos os direitos reservados.
            </div>

            {/* Legal Links */}
            <div className="flex space-x-6">
              <a href="#" className="text-sm text-white/80 hover:text-primary transition-colors">
                Política de Privacidade
              </a>
              <a href="#" className="text-sm text-white/80 hover:text-primary transition-colors">
                Termos de Uso
              </a>
              <a href="#" className="text-sm text-white/80 hover:text-primary transition-colors">
                Cookies
              </a>
            </div>

            {/* Tagline */}
            <div className="text-sm text-white/80 text-center md:text-right">
              <strong className="text-primary">Juntos, transformamos desafios em oportunidades.</strong>
              <br />
              Mibitech — soluções digitais para o futuro do seu negócio.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;