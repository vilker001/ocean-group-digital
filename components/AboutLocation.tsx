import { Mail, MapPin, Navigation, Phone } from 'lucide-react';

const address = 'Av. Julius Nyerere, Nº 1300, Edifício Torres Equador, Maputo, Moçambique';
const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;

const AboutLocation = () => (
  <section id="sobre-nos" className="location-section py-24 relative overflow-hidden">
    <div className="location-section__glow absolute top-0 right-0 w-[400px] h-[400px] rounded-full blur-[150px] pointer-events-none" />

    <div className="container mx-auto px-6 relative z-10">
      <div className="grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 flex flex-col justify-center">
          <div className="section-label mb-4">Ocean Group</div>
          <h2 className="location-section__title text-2xl md:text-3xl font-bold mb-6 tracking-tight">
            Estrutura Física e <span className="location-section__title-accent bg-clip-text text-transparent">Presença Global</span>
          </h2>
          <p className="location-section__description text-xs sm:text-sm leading-relaxed mb-8">
            Trabalhamos a partir do coração de Maputo para oferecer serviços digitais integrados a nível global.
            A nossa infraestrutura suporta marcas líderes através de engenharia, marketing de alta performance e suporte sob medida.
          </p>

          <div className="space-y-3 mb-8">
            <article className="location-card flex gap-4 p-4 rounded-2xl transition-all">
              <div className="location-card__icon location-card__icon--primary p-3 rounded-xl h-fit"><MapPin size={20} /></div>
              <div>
                <h3 className="location-card__title text-xs font-bold mb-1">Nosso Endereço</h3>
                <p className="location-card__text text-[11px]">{address}</p>
              </div>
            </article>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <article className="location-card flex gap-3 p-4 rounded-2xl items-center">
                <div className="location-card__icon location-card__icon--secondary p-2.5 rounded-lg shrink-0"><Phone size={16} /></div>
                <div className="min-w-0">
                  <h3 className="location-card__title text-[11px] font-bold mb-0.5">Telefone</h3>
                  <p className="location-card__text text-[11px] whitespace-nowrap">+258 87 837 6605</p>
                </div>
              </article>

              <article className="location-card flex gap-3 p-4 rounded-2xl items-center">
                <div className="location-card__icon location-card__icon--accent p-2.5 rounded-lg shrink-0"><Mail size={16} /></div>
                <div className="min-w-0 overflow-hidden">
                  <h3 className="location-card__title text-[11px] font-bold mb-0.5">E-mail</h3>
                  <p className="location-card__text text-[11px] break-all sm:break-normal sm:truncate" title="contacto@oceangroup.co.mz">contacto@oceangroup.co.mz</p>
                </div>
              </article>
            </div>
          </div>

          <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="button button--primary w-fit text-xs uppercase tracking-widest">
            <Navigation size={14} />
            Como Chegar
          </a>
        </div>

        <div className="lg:col-span-7">
          <div className="location-map relative rounded-[2rem] overflow-hidden aspect-[4/3] md:aspect-[16/10]">
            <iframe
              title="Google Maps Location - Ocean Group Maputo"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3587.1122754668277!2d32.5939226!3d-25.9644018!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1ee69a489115d9cf%3A0xe441634bc3d81822!2sAv.%20Julius%20Nyerere%2C%20Maputo!5e0!3m2!1spt-PT!2smz!4v1700000000000!5m2!1spt-PT!2smz"
              width="100%"
              height="100%"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default AboutLocation;
