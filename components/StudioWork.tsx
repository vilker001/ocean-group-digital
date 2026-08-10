import React from 'react';

const studioWork = [
    {
        title: "CONVERSION ARCHITECTURE",
        desc: "A pure digital fortress built for high-scale conversion and technical sovereignty.",
        tag: "High-End Development",
        img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=90",
        year: "2025"
    },
    {
        title: "AI-COGNITIVE SYSTEMS",
        desc: "Autonomous digital agents that manage, interact and close deals 24/7.",
        tag: "Next-Gen Automation",
        img: "https://images.unsplash.com/photo-1551288049-bbdac8626ad1?auto=format&fit=crop&w=1600&q=90",
        year: "2024"
    },
    {
        title: "EDITORIAL IDENTITY",
        desc: "Transforming brand perception through magnetic storytelling and visual authority.",
        tag: "Creative Direction",
        img: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1600&q=90",
        year: "2024"
    }
];

const StudioWork: React.FC = () => {
    return (
        <section id="work" className="bg-dark py-40">
            <div className="container mx-auto px-8 md:px-12 mb-32">
                <div className="grid lg:grid-cols-2 gap-20 items-end">
                    <div className="animate-reveal">
                        <h2 className="text-primary font-black uppercase tracking-[0.5em] text-[11px] mb-10">Portfolio Selection</h2>
                        <h3 className="text-6xl md:text-[8rem] font-black leading-[0.8] tracking-tighter text-white">
                            CRAFTING <br />
                            <span className="text-legendary italic">THE FUTURE.</span>
                        </h3>
                    </div>
                    <div className="pb-4 animate-reveal" style={{ animationDelay: '0.2s' }}>
                        <p className="text-xl text-slate-500 font-light leading-relaxed max-w-md">
                            A meticulously curated selection of projects where technical precision meets creative soul. No templates, just masterpieces.
                        </p>
                    </div>
                </div>
            </div>

            <div className="space-y-40">
                {studioWork.map((work, i) => (
                    <div key={i} className="group relative w-full h-screen overflow-hidden sticky top-0 border-t border-white/5">
                        <img
                            src={work.img}
                            className="absolute inset-0 w-full h-full object-cover grayscale opacity-40 group-hover:opacity-100 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-[2000ms] pointer-events-none"
                            alt={work.title}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/20 to-transparent"></div>

                        <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-24">
                            <div className="container mx-auto">
                                <div className="flex flex-col md:flex-row md:items-end justify-between gap-12">
                                    <div className="max-w-4xl group-hover:translate-x-6 transition-transform duration-700">
                                        <p className="text-primary font-black uppercase tracking-[0.4em] text-xs mb-6">{work.tag} — {work.year}</p>
                                        <h4 className="text-6xl md:text-[10rem] font-black text-white leading-none tracking-tighter mb-10">{work.title}</h4>
                                        <p className="text-xl md:text-2xl text-slate-400 font-light max-w-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000 delay-300">
                                            {work.desc}
                                        </p>
                                    </div>
                                    <div className="opacity-0 group-hover:opacity-100 transition-all duration-700 translate-y-10 group-hover:translate-y-0">
                                        <button className="px-14 py-8 bg-white text-dark font-black tracking-[0.3em] uppercase text-[10px] rounded-full hover:bg-primary hover:text-white transition-all">
                                            Case Details
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default StudioWork;
