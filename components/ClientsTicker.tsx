import React from 'react';

const clients = [
    { name: '01-CapitalFX Corporation', image: '/images/capital.png', scale: 'scale-[2.5]' },
    { name: 'Ergonómika', image: '/images/ergonomia.png', scale: 'scale-[1.0]' },
    { name: 'Igreja Mundial do Messias', image: '/images/igreja.png', scale: 'scale-[1.0]' },
    { name: 'GadgetVerse Store', image: '/images/byte.png', scale: 'scale-[2.5]' },
    { name: 'Aura Cerimonial', image: '/images/Aura.png', scale: 'scale-[1.4]' },
    { name: 'Yatel Solutions', image: '/images/yatel.png', scale: 'scale-[1.0]' },
];

const ClientsTicker: React.FC = () => {
    return (
        <section
            className="h-[88px] relative overflow-hidden flex items-center group"
            style={{
                background: '#EDF1FB',
                borderTop: '1px solid rgba(10,108,255,0.08)',
                borderBottom: '1px solid rgba(10,108,255,0.08)',
            }}
        >
            {/* Left fade + label */}
            <div
                className="absolute left-0 top-0 bottom-0 w-40 md:w-52 z-10 flex items-center justify-start pl-6"
                style={{ background: 'linear-gradient(to right, #EDF1FB 60%, transparent)' }}
            >
                <span className="text-[9px] font-bold uppercase tracking-[0.25em] whitespace-nowrap text-slate-400">
                    Nossos Clientes
                </span>
            </div>

            {/* Ticker content */}
            <div className="flex w-full overflow-hidden mask-fade-sides">
                <div className="flex animate-scroll-infinite gap-16 md:gap-20 items-center group-hover:pause-animation min-w-max">
                    {[...clients, ...clients, ...clients, ...clients].map((client, i) => (
                        <div
                            key={i}
                            className="flex items-center justify-center transition-all duration-300 cursor-default rounded-lg px-2 py-1 h-12 w-36"
                            style={{ opacity: 0.8 }}
                            onMouseEnter={e => (e.currentTarget as HTMLElement).style.opacity = '1'}
                            onMouseLeave={e => (e.currentTarget as HTMLElement).style.opacity = '0.8'}
                        >
                            <img
                                src={client.image}
                                alt={client.name}
                                className={`max-h-11 max-w-[140px] w-auto h-auto object-contain block transform ${client.scale}`}
                            />
                        </div>
                    ))}
                </div>
            </div>

            {/* Right fade */}
            <div
                className="absolute right-0 top-0 bottom-0 w-32 md:w-44 z-10 pointer-events-none"
                style={{ background: 'linear-gradient(to left, #EDF1FB, transparent)' }}
            />
        </section>
    );
};

export default ClientsTicker;
