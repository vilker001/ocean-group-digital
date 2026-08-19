import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import Logo from './Logo';
import Button from './ui/Button';

interface NavbarProps {
  onSimulateClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onSimulateClick }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { name: 'Soluções', href: '/#servicos' },
    { name: 'Benefícios', href: '/#marketing-benefits' },
    { name: 'Processo', href: '/#processo' },
    { name: 'Ecossistema', href: '/#ecossistema' },
    { name: 'Investimento', href: '/#precos' }
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    if (href.startsWith('/#')) {
      const id = href.replace('/#', '');
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        }, 300);
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(href);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${scrolled
          ? 'shadow-[0_4px_40px_rgba(10,108,255,0.08)]'
          : 'border-b border-transparent'
        }`}
      style={{
        background: scrolled
          ? 'rgba(247, 249, 255, 0.92)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(24px) saturate(180%)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(10,108,255,0.08)' : '1px solid transparent',
      }}
    >
      <div className="max-w-screen-2xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 group cursor-pointer hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A6CFF] rounded-lg p-1"
          aria-label="Ocean Group Página Inicial"
        >
          <Logo className="h-20 w-auto" variant="horizontal" theme={'light'} themed={false} neon={false} white={false} />
        </button>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {links.map(link => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="nav-link-animated text-[13px] py-1 flex items-center gap-1 cursor-pointer"
            >
              {link.name}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {/* CTA Button */}
          <Button
            onClick={onSimulateClick}
            className="hidden sm:inline-flex rounded-[14px] px-6 py-3 text-sm font-semibold tracking-normal normal-case flex items-center gap-2 hover:opacity-95 transition-all shadow-md hover:shadow-lg"
            style={{ minHeight: '44px', background: 'linear-gradient(135deg, #0052CC, #1677FF)' }}
          >
            Solicitar Proposta
            <span className="flex items-center justify-center border border-white/80 rounded-full p-0.5 ml-1">
              <ArrowRight size={12} className="text-white" />
            </span>
          </Button>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2.5 rounded-xl transition-colors text-slate-700 hover:bg-black/5 focus-visible:ring-2 focus-visible:ring-[#0A6CFF]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu de Navegação"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 top-0 left-0 w-full h-screen h-[100dvh] z-[999] flex flex-col justify-center p-8 sm:p-12 space-y-6"
          style={{
            background: '#F7F9FF',
            backdropFilter: 'blur(32px)',
            animation: 'revealUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards'
          }}
        >
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="absolute top-6 right-6 p-3 rounded-xl text-slate-700 hover:bg-black/5 transition-colors focus-visible:ring-2 focus-visible:ring-[#0A6CFF]"
            aria-label="Fechar Menu"
          >
            <X size={28} />
          </button>
          {links.map((link, i) => (
            <button
              key={link.href}
              className="text-xl sm:text-2xl font-bold tracking-tight text-left transition-colors text-[#0B1532] hover:text-[#0A6CFF] flex items-center gap-2 py-2"
              onClick={() => handleNavClick(link.href)}
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              {link.name}
            </button>
          ))}
          <Button
            onClick={() => { setMobileMenuOpen(false); onSimulateClick(); }}
            className="mt-6 rounded-xl px-8 py-4 text-sm font-semibold flex items-center justify-center gap-2"
            style={{ minHeight: '48px', background: 'linear-gradient(135deg, #0052CC, #1677FF)' }}
          >
            Solicitar Proposta
            <span className="flex items-center justify-center border border-white/80 rounded-full p-0.5">
              <ArrowRight size={12} className="text-white" />
            </span>
          </Button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
