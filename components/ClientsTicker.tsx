import React from 'react';
import { Wind, Grid, Network, Activity, Cpu, Layers, Zap, TrendingUp } from 'lucide-react';

const clients = [
    { name: 'Spiral Lavandarias', icon: Wind },
    { name: '4.you Services', icon: Grid },
    { name: 'Namaste Universe', icon: Network },
    { name: 'Igreja M. do Messias', icon: Activity },
    { name: 'Ergonómika', icon: Cpu },
    { name: 'Akam Capital Partners', icon: Layers },
    { name: 'Thunder Graphics', icon: Zap },
    { name: '01-Capital', icon: TrendingUp }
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
                    {[...clients, ...clients, ...clients, ...clients].map((client, i) => {
                        const ClientIcon = client.icon;
                        return (
                            <div
                                key={i}
                                className="flex items-center gap-3 transition-all duration-300 cursor-default rounded-lg px-3 py-2"
                                style={{ opacity: 0.3 }}
                                onMouseEnter={e => (e.currentTarget as HTMLElement).style.opacity = '1'}
                                onMouseLeave={e => (e.currentTarget as HTMLElement).style.opacity = '0.3'}
                            >
                                <ClientIcon
                                    size={24}
                                    style={{ color: '#0B1532' }}
                                />
                                <span
                                    className="text-xs font-extrabold uppercase tracking-wider hidden md:block whitespace-nowrap"
                                    style={{ color: '#0B1532' }}
                                >
                                    {client.name}
                                </span>
                            </div>
                        );
                    })}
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
