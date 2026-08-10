import React from 'react';

const projects = [
    {
        title: "CONVERSION ARCHITECTURE",
        category: "Web & Strategy",
        year: "2024",
        img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
        color: "bg-blue-600"
    },
    {
        title: "AI AGENT ECOSYSTEM",
        category: "Automation",
        year: "2024",
        img: "https://images.unsplash.com/photo-1551288049-bbdac8626ad1?auto=format&fit=crop&w=1200&q=80",
        color: "bg-blue-600"
    },
    {
        title: "MAGNETIC CONTENT",
        category: "Social Media",
        year: "2023",
        img: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=80",
        color: "bg-cyan-600"
    }
];

const WorkShowcase: React.FC = () => {
    return (
        <section id="work" className="py-32 bg-dark">
            <div className="container mx-auto px-6 mb-20">
                <div className="flex items-end justify-between">
                    <div className="max-w-3xl">
                        <p className="text-primary font-black uppercase tracking-[0.5em] text-[10px] mb-8">Nossos Projetos</p>
                        <h2 className="text-6xl md:text-9xl font-black tracking-tight text-white leading-none">
                            WORK THAT <br />
                            <span className="text-legendary italic">DEFINES MARKETS.</span>
                        </h2>
                    </div>
                    <div className="hidden md:block">
                        <span className="text-slate-500 font-bold uppercase tracking-widest text-xs">Scroll to Explore</span>
                    </div>
                </div>
            </div>

            <div className="space-y-32">
                {projects.map((project, i) => (
                    <div key={i} className="group relative w-full h-[70vh] md:h-screen overflow-hidden cursor-pointer">
                        <img
                            src={project.img}
                            className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                            alt={project.title}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>

                        <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-20">
                            <div className="container mx-auto">
                                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                                    <div className="animate-slide-up">
                                        <p className="text-primary font-black uppercase tracking-[0.4em] text-xs mb-4">{project.category} — {project.year}</p>
                                        <h3 className="text-5xl md:text-8xl font-black text-white tracking-tighter group-hover:translate-x-4 transition-transform duration-500">{project.title}</h3>
                                    </div>
                                    <div className="md:pb-4 opacity-0 group-hover:opacity-100 transition-opacity translate-y-4 group-hover:translate-y-0 duration-500">
                                        <button className="px-10 py-5 bg-white text-dark font-black uppercase tracking-widest text-[10px] rounded-full hover:bg-primary hover:text-white transition-all">
                                            View Case Study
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

export default WorkShowcase;
