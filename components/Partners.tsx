import React from 'react';

const partners = [
    { name: 'Services4you', icon: 'support_agent' },
    { name: 'Namaste Universe', icon: 'auto_awesome' },
    { name: 'Igreja Mundial do Messias', icon: 'account_balance' },
    { name: 'Ergonómica', icon: 'chair' },
    { name: 'AKAM Capital Partners', icon: 'account_balance_wallet' },
    { name: 'Thunder Graphics', icon: 'brush' },
    { name: 'Spiral Lavandarias', icon: 'local_laundry_service' },
    { name: 'Nylma Salão', icon: 'content_cut' },
    { name: '01-Capital Corp', icon: 'trending_up' }
];

const Partners: React.FC = () => {
    return (
        <section className="py-24 bg-dark/50 border-b border-white/5 relative overflow-hidden">
            <div className="container mx-auto px-12">
                <div className="flex flex-col md:flex-row items-center justify-between gap-16">
                    <div className="whitespace-nowrap">
                        <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.6em] mb-4">Trusted By sovereigns</p>
                        <h5 className="text-3xl font-black text-white tracking-tighter uppercase font-display">THE PRESTIGE BOARD</h5>
                    </div>

                    <div className="flex-1 w-full relative overflow-hidden">
                        <div className="flex items-center gap-16 md:gap-24 opacity-20 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-1000 group">
                            {partners.concat(partners.slice(0, 3)).map((partner, i) => (
                                <div
                                    key={i}
                                    className="flex items-center gap-4 cursor-default whitespace-nowrap"
                                >
                                    <span className="material-symbols-outlined text-4xl text-white group-hover:text-primary transition-colors">
                                        {partner.icon}
                                    </span>
                                    <span className="text-[11px] font-black tracking-widest text-white uppercase hidden md:inline">
                                        {partner.name}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Partners;
