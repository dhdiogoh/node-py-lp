import { Link } from 'react-router-dom';
import { Zap, MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-surface border-t border-border">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center space-x-3 mb-4">
              <div className="bg-gradient-primary text-white p-2 rounded-lg">
                <Zap className="w-6 h-6" />
              </div>
              <span className="text-2xl font-bold text-gradient">FluxFlow</span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              Transformando fluxos de trabalho com Python e IA.
            </p>
            <div className="flex items-center space-x-4">
              <a
                href="https://discord.gg/p4tsJKKagD"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-primary hover:text-primary-dark transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                <span className="text-sm font-medium">Discord Community</span>
              </a>
            </div>
          </div>

          {/* Produto */}
          <div className="md:col-span-1">
            <h3 className="font-semibold text-foreground mb-4">Produto</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/recursos" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                  Recursos
                </Link>
              </li>
              <li>
                <Link to="/automacao-python-ia" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                  Python + IA
                </Link>
              </li>
              <li>
                <Link to="/precos" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                  Preços
                </Link>
              </li>
              <li>
                <Link to="/contato" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                  Contato
                </Link>
              </li>
            </ul>
          </div>

          {/* Empresa */}
          <div className="md:col-span-1">
            <h3 className="font-semibold text-foreground mb-4">Empresa</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/empresa" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                  Eli Correa Sistemas
                </Link>
              </li>
              <li>
                <Link to="/politica-privacidade" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                  Política de Privacidade
                </Link>
              </li>
            </ul>
          </div>

          {/* Suporte */}
          <div className="md:col-span-1">
            <h3 className="font-semibold text-foreground mb-4">Suporte</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://discord.gg/p4tsJKKagD"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                >
                  Discord Community
                </a>
              </li>
              <li>
                <a
                  href="https://app.fluxflow.com.br/auth/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                >
                  Login
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-muted-foreground text-sm text-center md:text-left">
              © 2024 FluxFlow - 59.387.507/0001-92 - Eli Correa Sistemas Ltda. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;