import React from 'react';
import { ArrowUpRight, Instagram, Mail, MapPin, ShieldCheck } from 'lucide-react';
import Logo from './Logo';

const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="ocean-footer">
      <div className="ocean-footer__glow ocean-footer__glow--one" />
      <div className="ocean-footer__glow ocean-footer__glow--two" />
      <div className="ocean-footer__inner">
        <section className="ocean-footer__intro">
          <Logo className="h-14 w-auto" variant="horizontal" theme="light" white />
          <h2>Estratégia, design e tecnologia para negócios que querem avançar.</h2>
          <p>Transformamos desafios digitais em experiências claras, úteis e preparadas para crescer.</p>
          <a className="ocean-footer__email" href="mailto:contacto@oceangroup.co.mz"><Mail size={17} />contacto@oceangroup.co.mz <ArrowUpRight size={16} /></a>
        </section>

        <nav className="ocean-footer__links" aria-label="Navegação do rodapé">
          <div><span>Navegação</span><a href="/#servicos">Soluções</a><a href="/#processo">Como trabalhamos</a><a href="/#ecossistema">Ecossistema</a><a href="/#precos">Investimento</a></div>
          <div><span>Contacto</span><a href="/#contacto">Iniciar projeto</a><a href="mailto:contacto@oceangroup.co.mz">Enviar e-mail</a><a href="https://www.instagram.com/oceangroup_mz/?utm_source=ig_web_button_share_sheet" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={13} /></a></div>
        </nav>

        <aside className="ocean-footer__location"><MapPin size={18} /><span>Baseados em</span><strong>Maputo, Moçambique</strong><p>Projetos locais, ambição global.</p></aside>

        <div className="ocean-footer__bottom"><p>© {year} Ocean Group. Todos os direitos reservados.</p><span><ShieldCheck size={15} />Infraestrutura segura e escalável</span><div><a href="https://www.instagram.com/oceangroup_mz/?utm_source=ig_web_button_share_sheet" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={17} /></a><a href="mailto:contacto@oceangroup.co.mz" aria-label="E-mail"><Mail size={17} /></a></div></div>
      </div>
    </footer>
  );
};

export default Footer;
