Created At: 2026-07-30T08:43:28Z
Completed At: 2026-07-30T08:43:28Z
File Path: `file:///c:/Users/BDO/OneDrive/Desktop%20-%20Copy/OCEAN%20GROUP/components/ServiceDetail.tsx`
Total Lines: 706
Total Bytes: 40001
Showing lines 1 to 706
The following code has been modified to include a line number before every line, in the format: <line_number>: <original_line>. Please note that any changes targeting the original code should remove the line number, colon, and leading space.
1: import React, { useEffect, useMemo, useState } from 'react';
2: import { useNavigate, useParams } from 'react-router-dom';
3: import {
4:   ArrowLeft,
5:   ArrowRight,
6:   ArrowUpRight,
7:   Check,
8:   ChevronRight,
9:   Clock3,
10:   Code2,
11:   Layers3,
12:   PenTool,
13:   Rocket,
14:   Search,
15:   ShieldCheck,
16:   Sparkles,
17:   Target,
18:   Zap,
19:   CheckCircle2,
20:   BarChart3,
21:   MousePointer2,
22: } from 'lucide-react';
23: import { defaultService, servicesData } from '../data';
24: import Footer from './Footer';
25: import Logo from './Logo';
26: import OceanBot from './OceanBot';
27: 
28: /** Barra de "chrome" de navegador — o motivo visual que assina esta página. */
29: const FrameChrome: React.FC<{ url: string }> = ({ url }) => (
30:   <div className="flex items-center gap-2 px-4 py-3 bg-white border-b border-slate-100 rounded-t-[1.5rem]">
31:     <div className="flex items-center gap-1.5">
32:       <span className="size-3 rounded-full bg-[#FF5F56] inline-block shadow-sm" />
33:       <span className="size-3 rounded-full bg-[#FFBD2E] inline-block shadow-sm" />
34:       <span className="size-3 rounded-full bg-[#27C93F] inline-block shadow-sm" />
35:     </div>
36:     <div className="flex-1 max-w-md mx-auto bg-[#F7F9FF] border border-slate-100 rounded-full px-4 py-1.5 text-[11px] text-slate-500 font-medium text-center truncate tracking-wide">
37:       {url}
38:     </div>
39:   </div>
40: );
41: 
42: const ServiceDetail: React.FC = () => {
43:   const { id } = useParams<{ id: string }>();
44:   const navigate = useNavigate();
45:   const service = useMemo(
46:     () => servicesData[id || ''] || { ...defaultService, title: id?.replace(/-/g, ' ') || 'Serviço' },
47:     [id],
48:   );
49:   const [activeDeliverable, setActiveDeliverable] = useState(0);
50: 
51:   const deliverables = service.deliverables.items || [];
52:   const currentDeliverable = deliverables[activeDeliverable] || deliverables[0];
53:   const heroImage: string | undefined = (service as { heroImage?: string }).heroImage;
54: 
55:   useEffect(() => {
56:     window.scrollTo(0, 0);
57:     setActiveDeliverable(0);
58:   }, [id]);
59: 
60:   const openContact = () => {
61:     window.location.href = `mailto:contacto@oceangroup.co.mz?subject=${encodeURIComponent(`Projeto: ${service.title}`)}`;
62:   };
63: 
64:   const scrollToPlans = () => document.getElementById('planos')?.scrollIntoView({ behavior: 'smooth' });
65: 
66:   return (
67:     <div className="min-h-screen bg-[#F7F9FF] text-[#0B1532] font-sans overflow-x-hidden selection:bg-[#0A6CFF]/20 selection:text-[#0B1532]">
68: 
69:       {/* Floating Header Nav */}
70:       <header className="sticky top-0 left-0 right-0 z-50 bg-[#F7F9FF]/80 backdrop-blur-xl border-b border-slate-200/50 transition-all duration-300">
71:         <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
72:           <button
73:             className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-xs font-semibold text-[#2D3F5F] hover:text-[#0A6CFF] hover:border-[#0A6CFF]/30 hover:shadow-sm transition-all cursor-pointer"
74:             onClick={() => navigate('/')}
75:           >
76:             <ArrowLeft size={15} />
77:             <span>Voltar</span>
78:           </button>
79: 
80:           <button
81:             className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
82:             onClick={() => navigate('/')}
83:             aria-label="Ocean Group, página inicial"
84:           >
85:             <Logo className="h-9 w-auto" variant="horizontal" theme="light" />
86:           </button>
87: 
88:           <button
89:             className="hidden sm:inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0A6CFF] hover:bg-[#0052CC] text-white text-xs font-bold shadow-[0_8px_20px_rgba(10,108,255,0.25)] hover:-translate-y-0.5 transition-all cursor-pointer"
90:             onClick={openContact}
91:           >
92:             Solicitar Proposta <ArrowUpRight size={15} />
93:           </button>
94:         </div>
95:       </header>
96: 
97:       <main className="relative z-10">
98: 
99:         {/* ============ HERO SECTION ============ */}
100:         <section className="pt-20 pb-28 px-6 relative overflow-hidden">
101:           {/* Subtle Background Glows matching the reference image */}
102:           <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(10,108,255,0.06)_0%,transparent_70%)] rounded-full blur-3xl pointer-events-none -z-10 -translate-y-1/4 translate-x-1/4" />
103:           
104:           <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-16 items-center">
105:             
106:             {/* Copy Column */}
107:             <div className="lg:col-span-6 space-y-8">
108: 
109:               <div className="space-y-6">
110:                 {/* Pill Badge matching reference */}
111:                 <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EBF3FF] border border-[#0A6CFF]/10 text-[11px] font-bold uppercase tracking-widest text-[#0A6CFF]">
112:                   <Sparkles size={14} className="text-[#0A6CFF]" />
113:                   <span>Solução Digital Especializada</span>
114:                 </div>
115: 
116:                 <h1 className="text-4xl sm:text-[3.5rem] lg:text-[4rem] font-extrabold tracking-tight text-[#0B1532] leading-[1.05] font-display">
117:                   {service.title}
118:                   <span className="text-[#0A6CFF]">.</span>
119:                 </h1>
120: 
121:                 <div className="space-y-3">
122:                   <p className="text-xl sm:text-2xl font-semibold text-[#0B1532] leading-snug tracking-tight">
123:                     {service.subtitle}
124:                   </p>
125:                   <p className="text-base text-[#5B6F8C] leading-relaxed max-w-lg">
126:                     {service.description}
127:                   </p>
128:                 </div>
129:               </div>
130: 
131:               {/* Action Buttons matching reference */}
132:               <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
133:                 <button
134:                   className="px-8 py-4.5 rounded-full bg-[#0A6CFF] hover:bg-[#0052CC] text-white font-bold text-[15px] shadow-[0_8px_24px_rgba(10,108,255,0.3)] hover:shadow-[0_12px_28px_rgba(10,108,255,0.4)] hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 cursor-pointer"
135:                   onClick={openContact}
136:                 >
137:                   <Rocket size={18} />
138:                   Solicitar Diagnóstico Gratuito
139:                   <ArrowRight size={18} />
140:                 </button>
141: 
142:                 <button
143:                   className="px-8 py-4 rounded-full bg-white border border-slate-200 text-[#0B1532] hover:text-[#0A6CFF] hover:border-slate-300 hover:shadow-sm text-[15px] font-bold transition-all flex items-center justify-center gap-3 cursor-pointer"
144:                   onClick={scrollToPlans}
145:                 >
146:                   <span className="flex items-center justify-center size-6 rounded-full bg-[#EBF3FF] text-[#0A6CFF]">
147:                     <ArrowUpRight size={14} className="stroke-[2.5]" />
148:                   </span>
149:                   Ver Planos
150:                 </button>
151:               </div>
152: 
153:               {/* Metrics / Trust Badges matching reference structure */}
154:               <div className="pt-6 flex items-center gap-4 text-sm font-semibold text-[#0B1532]">
155:                 <div className="flex items-center gap-1.5 text-[#F59E0B]">
156:                   <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
157:                 </div>
158:                 <span>5.0/5</span>
159:                 <span className="text-slate-300 px-2">•</span>
160:                 <span className="text-[#5B6F8C] font-medium text-sm">
161:                   Projetos de alta performance entregues
162:                 </span>
163:               </div>
164:             </div>
165: 
166:             {/* Interactive Browser Frame Column */}
167:             <div className="lg:col-span-6 relative">
168:               <div className="relative rounded-[1.5rem] bg-white border border-slate-100 shadow-[0_24px_80px_-12px_rgba(11,21,50,0.08)] overflow-hidden group">
169:                 <FrameChrome url={`ocean.mz/${id || 'solucao'}`} />
170: 
171:                 {heroImage ? (
172:                   <div className="relative aspect-[4/3] sm:aspect-[16/10] overflow-hidden bg-slate-50">
173:                     <img
174:                       className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
175:                       src={heroImage}
176:                       alt={service.title}
177:                       loading="lazy"
178:                     />
179:                     <div className="absolute top-5 right-5 p-3.5 rounded-2xl bg-white/90 backdrop-blur-md text-[#0A6CFF] shadow-xl border border-white/50">
180:                       <service.icon size={24} strokeWidth={2.5} />
181:                     </div>
182:                   </div>
183:                 ) : (
184:                   <div className="p-12 space-y-10 bg-white min-h-[400px] flex flex-col justify-center relative overflow-hidden">
185:                     <div className="absolute top-0 right-0 w-64 h-64 bg-[#0A6CFF]/[0.03] rounded-bl-full pointer-events-none" />
186:                     
187:                     <div className="flex items-center justify-between relative z-10">
188:                       <div className="p-4 rounded-2xl bg-[#EBF3FF] text-[#0A6CFF]">
189:                         <service.icon size={32} strokeWidth={2.5} />
190:                       </div>
191:                       <span className="px-3.5 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center gap-2">
192:                         <span className="size-2 rounded-full bg-emerald-500 animate-ping" />
193:                         Sistema Ativo
194:                       </span>
195:                     </div>
196: 
197:                     <div className="space-y-4 relative z-10">
198:                       <span className="text-[11px] font-bold uppercase tracking-widest text-[#0A6CFF]">
199:                         Preview da Solução
200:                       </span>
201:                       <h2 className="text-3xl lg:text-4xl font-extrabold text-[#0B1532] font-display tracking-tight leading-tight">{service.title}</h2>
202:                     </div>
203: 
204:                     <div className="grid grid-cols-3 gap-4 pt-2 relative z-10">
205:                       <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 text-center">
206:                         <span className="text-[10px] text-slate-500 uppercase font-bold block">Estratégia</span>
207:                         <div className="size-6 mx-auto mt-2 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
208:                           <Check size={12} className="stroke-[3]" />
209:                         </div>
210:                       </div>
211:                       <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 text-center">
212:                         <span className="text-[10px] text-slate-500 uppercase font-bold block">Design</span>
213:                         <div className="size-6 mx-auto mt-2 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
214:                           <Check size={12} className="stroke-[3]" />
215:                         </div>
216:                       </div>
217:                       <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 text-center">
218:                         <span className="text-[10px] text-slate-500 uppercase font-bold block">Desempenho</span>
219:                         <div className="size-6 mx-auto mt-2 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
220:                           <Check size={12} className="stroke-[3]" />
221:                         </div>
222:                       </div>
223:                     </div>
224:                   </div>
225:                 )}
226:               </div>
227: 
228:               {/* Floating callout matching reference aesthetics */}
229:               <div className="absolute -bottom-6 -left-6 hidden sm:flex items-center gap-4 p-5 rounded-2xl bg-white border border-slate-100 shadow-[0_12px_40px_rgba(11,21,50,0.08)] z-20">
230:                 <div className="size-12 rounded-full bg-[#EBF3FF] flex items-center justify-center text-[#0A6CFF]">
231:                   <Sparkles size={20} />
232:                 </div>
233:                 <div>
234:                   <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 block mb-0.5">Arquitetura</span>
235:                   <strong className="text-sm font-extrabold text-[#0B1532]">Premium & Escalável</strong>
236:                 </div>
237:               </div>
238:             </div>
239: 
240:           </div>
241:         </section>
242: 
243:         {/* ============ TRUST SIGNALS STRIP (Matching reference bottom strip) ============ */}
244:         <section className="py-12 border-y border-slate-200 bg-white">
245:           <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
246:             <div className="flex items-center gap-4 group">
247:               <div className="size-12 rounded-full bg-[#EBF3FF] flex items-center justify-center text-[#0A6CFF] shrink-0 group-hover:scale-110 transition-transform">
248:                 <Target size={22} className="stroke-[2.5]" />
249:               </div>
250:               <div>
251:                 <h4 className="text-[15px] font-bold text-[#0B1532]">Foco no Resultado</h4>
252:                 <p className="text-xs text-[#5B6F8C] font-medium mt-0.5">Soluções orientadas à conversão.</p>
253:               </div>
254:             </div>
255: 
256:             <div className="flex items-center gap-4 group">
257:               <div className="size-12 rounded-full bg-[#EBF3FF] flex items-center justify-center text-[#0A6CFF] shrink-0 group-hover:scale-110 transition-transform">
258:                 <Layers3 size={22} className="stroke-[2.5]" />
259:               </div>
260:               <div>
261:                 <h4 className="text-[15px] font-bold text-[#0B1532]">Ecossistema Integrado</h4>
262:                 <p className="text-xs text-[#5B6F8C] font-medium mt-0.5">Sinergia total com o seu negócio.</p>
263:               </div>
264:             </div>
265: 
266:             <div className="flex items-center gap-4 group">
267:               <div className="size-12 rounded-full bg-[#EBF3FF] flex items-center justify-center text-[#0A6CFF] shrink-0 group-hover:scale-110 transition-transform">
268:                 <Rocket size={22} className="stroke-[2.5]" />
269:               </div>
270:               <div>
271:                 <h4 className="text-[15px] font-bold text-[#0B1532]">Pronto para Escalar</h4>
272:                 <p className="text-xs text-[#5B6F8C] font-medium mt-0.5">Base técnica moderna e veloz.</p>
273:               </div>
274:             </div>
275:           </div>
276:         </section>
277: 
278:         {/* ============ CHALLENGES / PAIN POINTS ============ */}
279:         {service.painPoints.length > 0 && (
280:           <section className="py-32 px-6 bg-[#F7F9FF]">
281:             <div className="max-w-7xl mx-auto space-y-16">
282: 
283:               <div className="text-center max-w-3xl mx-auto space-y-5">
284:                 <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-50 text-rose-600 text-[11px] font-bold uppercase tracking-widest border border-rose-100">
285:                   Onde se perde valor
286:                 </span>
287:                 <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#0B1532] font-display tracking-tight leading-[1.1]">
288:                   O custo invisível de não estruturar a sua presença digital
289:                 </h2>
290:                 <p className="text-base sm:text-lg text-[#5B6F8C] leading-relaxed">
291:                   Antes de construir qualquer linha de código ou design, identificamos os obstáculos reais que estão a custar dinheiro, tempo e clientes à sua operação.
292:                 </p>
293:               </div>
294: 
295:               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
296:                 {service.painPoints.map((point, index) => (
297:                   <article
298:                     key={point.title}
299:                     className="p-10 rounded-[1.5rem] bg-white border border-slate-100 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group"
300:                   >
301:                     <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50/50 rounded-bl-[4rem] pointer-events-none group-hover:bg-rose-50/50 transition-colors duration-500" />
302:                     <span className="relative z-10 text-[3rem] font-extrabold text-slate-200 group-hover:text-rose-200 transition-colors font-display block mb-4 leading-none tracking-tighter">
303:                       0{index + 1}
304:                     </span>
305:                     <h3 className="relative z-10 text-xl font-extrabold text-[#0B1532] mb-3 leading-snug tracking-tight">{point.title}</h3>
306:                     <p className="relative z-10 text-sm text-[#5B6F8C] leading-relaxed font-medium">{point.description}</p>
307:                   </article>
308:                 ))}
309:               </div>
310: 
311:             </div>
312:           </section>
313:         )}
314: 
315:         {/* ============ BENEFITS & IMPACT ============ */}
316:         {service.benefits.length > 0 && (
317:           <section className="py-32 px-6 bg-white border-y border-slate-100">
318:             <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-16 items-center">
319: 
320:               {/* Benefits Copy & List */}
321:               <div className="lg:col-span-7 space-y-10">
322:                 <div className="space-y-5">
323:                   <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EBF3FF] border border-[#0A6CFF]/10 text-[#0A6CFF] text-[11px] font-bold uppercase tracking-widest">
324:                     A Mudança na Prática
325:                   </span>
326:                   <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#0B1532] font-display tracking-tight leading-[1.1]">
327:                     Uma base sólida construída para tornar o seu negócio imbatível
328:                   </h2>
329:                 </div>
330: 
331:                 <div className="space-y-5">
332:                   {service.benefits.map((benefit) => (
333:                     <div
334:                       key={benefit.title}
335:                       className="p-6 rounded-2xl bg-white border border-slate-100 hover:shadow-[0_10px_30px_rgba(11,21,50,0.04)] hover:border-slate-200 transition-all flex items-start gap-5 group"
336:                     >
337:                       <div className="size-10 rounded-full bg-[#EBF3FF] text-[#0A6CFF] shrink-0 flex items-center justify-center group-hover:scale-110 transition-transform">
338:                         <CheckCircle2 size={20} strokeWidth={2.5} />
339:                       </div>
340:                       <div>
341:                         <h3 className="text-lg font-bold text-[#0B1532] mb-1.5 tracking-tight">{benefit.title}</h3>
342:                         <p className="text-[13px] text-[#5B6F8C] leading-relaxed font-medium">{benefit.description}</p>
343:                       </div>
344:                     </div>
345:                   ))}
346:                 </div>
347:               </div>
348: 
349:               {/* Interactive Impact Visualizer Box */}
350:               <div className="lg:col-span-5 relative">
351:                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[radial-gradient(circle,rgba(10,108,255,0.05)_0%,transparent_60%)] rounded-full blur-2xl pointer-events-none -z-10" />
352:                 
353:                 <div className="p-10 rounded-[2rem] bg-white border border-slate-100 shadow-[0_24px_80px_-12px_rgba(11,21,50,0.08)] space-y-8 relative overflow-hidden">
354:                   
355:                   <div className="flex items-center justify-between border-b border-slate-100 pb-6">
356:                     <span className="text-[11px] font-bold uppercase tracking-widest text-[#0B1532] flex items-center gap-2">
357:                       <BarChart3 size={18} className="text-[#0A6CFF]" />
358:                       Impacto Projetado
359:                     </span>
360:                     <span className="px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest bg-emerald-50 text-emerald-600 border border-emerald-100">
361:                       Métricas Ativas
362:                     </span>
363:                   </div>
364: 
365:                   <div className="space-y-6">
366:                     <div className="flex items-end justify-between">
367:                       <span className="text-sm font-bold text-[#5B6F8C]">Conversão Global</span>
368:                       <span className="text-[2.5rem] font-black text-[#0B1532] font-display leading-none tracking-tight">+140%</span>
369:                     </div>
370: 
371:                     <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
372:                       <div className="h-full bg-[#0A6CFF] rounded-full w-[85%] relative overflow-hidden">
373:                         <div className="absolute inset-0 bg-white/20 w-1/2 animate-[translateX_2s_infinite]" />
374:                       </div>
375:                     </div>
376: 
377:                     <p className="text-xs text-[#5B6F8C] leading-relaxed font-medium">
378:                       Interfaces desenhadas reduzem o atrito cognitivo, guiando o cliente para a ação de compra.
379:                     </p>
380:                   </div>
381: 
382:                   <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
383:                     <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
384:                       <MousePointer2 size={18} className="text-[#0A6CFF] mb-2" />
385:                       <span className="text-[10px] text-slate-500 uppercase font-bold block mb-1">Jornada</span>
386:                       <strong className="text-[13px] font-extrabold text-[#0B1532]">Zero Fricção</strong>
387:                     </div>
388:                     <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
389:                       <Zap size={18} className="text-[#00C2B3] mb-2" />
390:                       <span className="text-[10px] text-slate-500 uppercase font-bold block mb-1">Performance</span>
391:                       <strong className="text-[13px] font-extrabold text-[#0B1532]">Veloz</strong>
392:                     </div>
393:                   </div>
394:                 </div>
395:               </div>
396: 
397:             </div>
398:           </section>
399:         )}
400: 
401:         {/* ============ PROCESS ROADMAP ============ */}
402:         <section className="py-32 px-6 bg-[#F7F9FF]">
403:           <div className="max-w-7xl mx-auto space-y-20">
404: 
405:             <div className="text-center max-w-3xl mx-auto space-y-5">
406:               <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-600 text-[11px] font-bold uppercase tracking-widest shadow-sm">
407:                 Como Trabalhamos
408:               </span>
409:               <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#0B1532] font-display tracking-tight leading-[1.1]">
410:                 Um processo maduro, desde o planeamento até ao lançamento
411:               </h2>
412:               <p className="text-base sm:text-lg text-[#5B6F8C] leading-relaxed">
413:                 Eliminamos a incerteza com marcos claros, documentação rigorosa e entregas previsíveis de altíssimo padrão.
414:               </p>
415:             </div>
416: 
417:             <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
418:               <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-px bg-slate-200 z-0" />
419:               
420:               <div className="p-8 rounded-[1.5rem] bg-white border border-slate-100 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] transition-all space-y-6 relative z-10 group">
421:                 <div className="flex items-center justify-between">
422:                   <span className="text-5xl font-extrabold text-slate-100 font-display leading-none tracking-tighter group-hover:text-[#0A6CFF] transition-colors">01</span>
423:                   <div className="size-12 rounded-full bg-[#EBF3FF] text-[#0A6CFF] flex items-center justify-center group-hover:scale-110 transition-transform">
424:                     <Search size={22} className="stroke-[2.5]" />
425:                   </div>
426:                 </div>
427:                 <div>
428:                   <h3 className="text-[17px] font-extrabold text-[#0B1532] mb-2 tracking-tight">Descoberta</h3>
429:                   <p className="text-[13px] text-[#5B6F8C] leading-relaxed font-medium">Mapeamos metas comerciais, perfil de cliente e os requisitos do projeto.</p>
430:                 </div>
431:               </div>
432: 
433:               <div className="p-8 rounded-[1.5rem] bg-white border border-slate-100 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] transition-all space-y-6 relative z-10 group">
434:                 <div className="flex items-center justify-between">
435:                   <span className="text-5xl font-extrabold text-slate-100 font-display leading-none tracking-tighter group-hover:text-[#0A6CFF] transition-colors">02</span>
436:                   <div className="size-12 rounded-full bg-[#EBF3FF] text-[#0A6CFF] flex items-center justify-center group-hover:scale-110 transition-transform">
437:                     <PenTool size={22} className="stroke-[2.5]" />
438:                   </div>
439:                 </div>
440:                 <div>
441:                   <h3 className="text-[17px] font-extrabold text-[#0B1532] mb-2 tracking-tight">Arquitetura Visual</h3>
442:                   <p className="text-[13px] text-[#5B6F8C] leading-relaxed font-medium">Validamos a jornada e criamos o design system antes de codificar.</p>
443:                 </div>
444:               </div>
445: 
446:               <div className="p-8 rounded-[1.5rem] bg-white border border-slate-100 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] transition-all space-y-6 relative z-10 group">
447:                 <div className="flex items-center justify-between">
448:                   <span className="text-5xl font-extrabold text-slate-100 font-display leading-none tracking-tighter group-hover:text-[#0A6CFF] transition-colors">03</span>
449:                   <div className="size-12 rounded-full bg-[#EBF3FF] text-[#0A6CFF] flex items-center justify-center group-hover:scale-110 transition-transform">
450:                     <Code2 size={22} className="stroke-[2.5]" />
451:                   </div>
452:                 </div>
453:                 <div>
454:                   <h3 className="text-[17px] font-extrabold text-[#0B1532] mb-2 tracking-tight">Engenharia</h3>
455:                   <p className="text-[13px] text-[#5B6F8C] leading-relaxed font-medium">Desenvolvimento robusto e escalável com checkpoints semanais.</p>
456:                 </div>
457:               </div>
458: 
459:               <div className="p-8 rounded-[1.5rem] bg-white border border-slate-100 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] transition-all space-y-6 relative z-10 group">
460:                 <div className="flex items-center justify-between">
461:                   <span className="text-5xl font-extrabold text-slate-100 font-display leading-none tracking-tighter group-hover:text-[#0A6CFF] transition-colors">04</span>
462:                   <div className="size-12 rounded-full bg-[#EBF3FF] text-[#0A6CFF] flex items-center justify-center group-hover:scale-110 transition-transform">
463:                     <Rocket size={22} className="stroke-[2.5]" />
464:                   </div>
465:                 </div>
466:                 <div>
467:                   <h3 className="text-[17px] font-extrabold text-[#0B1532] mb-2 tracking-tight">Lançamento</h3>
468:                   <p className="text-[13px] text-[#5B6F8C] leading-relaxed font-medium">Deploy seguro, testes rigorosos de qualidade e otimização SEO.</p>
469:                 </div>
470:               </div>
471:             </div>
472: 
473:           </div>
474:         </section>
475: 
476:         {/* ============ DELIVERABLES TABBED SHOWCASE ============ */}
477:         {deliverables.length > 0 && (
478:           <section className="py-32 px-6 bg-white border-y border-slate-100">
479:             <div className="max-w-7xl mx-auto space-y-16">
480: 
481:               <div className="text-center max-w-3xl mx-auto space-y-5">
482:                 <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EBF3FF] border border-[#0A6CFF]/10 text-[#0A6CFF] text-[11px] font-bold uppercase tracking-widest">
483:                   Escopo Detalhado
484:                 </span>
485:                 <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#0B1532] font-display tracking-tight leading-[1.1]">
486:                   {service.deliverables.title}
487:                 </h2>
488:                 <p className="text-base sm:text-lg text-[#5B6F8C] leading-relaxed">
489:                   Não entregamos partes soltas. Entregamos módulos que se integram num ecossistema digital perfeito para o seu crescimento.
490:                 </p>
491:               </div>
492: 
493:               <div className="grid lg:grid-cols-12 gap-12 items-stretch">
494: 
495:                 {/* Left Tabs Selector */}
496:                 <div className="lg:col-span-5 flex flex-col justify-center space-y-3">
497:                   {deliverables.map((item, index) => {
498:                     const isActive = activeDeliverable === index;
499:                     return (
500:                       <button
501:                         key={item.title}
502:                         onClick={() => setActiveDeliverable(index)}
503:                         onMouseEnter={() => setActiveDeliverable(index)}
504:                         className={`w-full p-6 rounded-2xl text-left transition-all cursor-pointer flex items-start gap-5 ${
505:                           isActive
506:                             ? 'bg-[#F7F9FF] border border-slate-200 shadow-sm'
507:                             : 'bg-white border border-transparent hover:bg-slate-50'
508:                         }`}
509:                       >
510:                         <span className={`text-xl font-extrabold font-display leading-none mt-0.5 tracking-tight ${isActive ? 'text-[#0A6CFF]' : 'text-slate-300'}`}>
511:                           0{index + 1}
512:                         </span>
513:                         <div>
514:                           <h4 className={`text-[15px] font-extrabold mb-1.5 tracking-tight ${isActive ? 'text-[#0B1532]' : 'text-[#2D3F5F]'}`}>
515:                             {item.title}
516:                           </h4>
517:                           <p className={`text-[13px] leading-relaxed line-clamp-2 font-medium ${isActive ? 'text-[#5B6F8C]' : 'text-slate-400'}`}>
518:                             {item.description}
519:                           </p>
520:                         </div>
521:                       </button>
522:                     );
523:                   })}
524:                 </div>
525: 
526:                 {/* Right Stage Display */}
527:                 <div className="lg:col-span-7">
528:                   <div className="rounded-[1.5rem] bg-white border border-slate-100 overflow-hidden shadow-[0_24px_80px_-12px_rgba(11,21,50,0.08)] h-full flex flex-col justify-between">
529:                     <FrameChrome url={`ocean.mz/${id || 'solucao'}/modulo-0${activeDeliverable + 1}`} />
530: 
531:                     <div className="relative flex-1 min-h-[360px] flex items-center justify-center p-10 overflow-hidden bg-[#F7F9FF]">
532:                       {currentDeliverable?.image ? (
533:                         <img
534:                           src={currentDeliverable.image}
535:                           alt={currentDeliverable.title}
536:                           className="w-full h-full object-cover rounded-xl border border-slate-200 shadow-sm"
537:                         />
538:                       ) : (
539:                         <div className="text-center space-y-5">
540:                           <div className="size-24 mx-auto rounded-full bg-white border border-slate-200 shadow-sm text-[#0A6CFF] flex items-center justify-center">
541:                             <service.icon size={48} strokeWidth={2} />
542:                           </div>
543:                           <p className="text-[11px] text-slate-500 uppercase tracking-widest font-bold">
544:                             Visualização do Módulo 0{activeDeliverable + 1}
545:                           </p>
546:                         </div>
547:                       )}
548:                     </div>
549: 
550:                     <div className="p-8 bg-white border-t border-slate-100">
551:                       <div className="flex items-center gap-3 mb-4">
552:                         <span className="px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest bg-slate-100 text-slate-600">
553:                           Módulo 0{activeDeliverable + 1} de {deliverables.length}
554:                         </span>
555:                         <div className="h-px flex-1 bg-slate-100" />
556:                       </div>
557:                       <h3 className="text-xl font-extrabold text-[#0B1532] mb-2 tracking-tight">{currentDeliverable?.title}</h3>
558:                       <p className="text-[13px] text-[#5B6F8C] leading-relaxed font-medium">{currentDeliverable?.description}</p>
559:                     </div>
560:                   </div>
561:                 </div>
562: 
563:               </div>
564: 
565:             </div>
566:           </section>
567:         )}
568: 
569:         {/* ============ PRICING SECTION ============ */}
570:         <section className="py-32 px-6 bg-[#F7F9FF]" id="planos">
571:           <div className="max-w-7xl mx-auto space-y-20">
572: 
573:             <div className="text-center max-w-3xl mx-auto space-y-5">
574:               <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EBF3FF] border border-[#0A6CFF]/10 text-[#0A6CFF] text-[11px] font-bold uppercase tracking-widest">
575:                 Planos & Valores
576:               </span>
577:               <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#0B1532] font-display tracking-tight leading-[1.1]">
578:                 Um investimento desenhado para o seu momento de escala
579:               </h2>
580:               <p className="text-base sm:text-lg text-[#5B6F8C] leading-relaxed">
581:                 Opções transparentes. Escolha o nível de profundidade que a sua operação exige hoje.
582:               </p>
583:             </div>
584: 
585:             <div className={`grid gap-8 justify-center items-start ${
586:               service.pricing.length === 1 ? 'max-w-md mx-auto grid-cols-1' :
587:               service.pricing.length === 2 ? 'max-w-3xl mx-auto md:grid-cols-2' :
588:               'md:grid-cols-2 lg:grid-cols-3'
589:             }`}>
590:               {service.pricing.map((plan) => (
591:                 <article
592:                   key={plan.name}
593:                   className={`rounded-[2rem] p-10 flex flex-col border transition-all duration-300 relative h-full ${
594:                     plan.highlight
595:                       ? 'bg-white border-[#0A6CFF]/20 shadow-[0_24px_80px_-12px_rgba(10,108,255,0.15)] ring-1 ring-[#0A6CFF]/10 lg:-translate-y-2'
596:                       : 'bg-white border-slate-100 hover:border-slate-200 hover:shadow-[0_12px_40px_rgba(11,21,50,0.06)]'
597:                   }`}
598:                 >
599:                   {plan.highlight && (
600:                      <span className="absolute -top-4 left-1/2 -translate-x-1/2 px-5 py-2 rounded-full bg-[#0B1532] text-white text-[10px] font-black uppercase tracking-widest shadow-lg">
601:                       Escolha Popular
602:                     </span>
603:                   )}
604: 
605:                   <div className="flex-1 space-y-8">
606:                     <div>
607:                       <h3 className="text-2xl font-extrabold text-[#0B1532] mb-1.5 font-display tracking-tight">{plan.name}</h3>
608:                       <p className="text-[13px] text-[#5B6F8C] font-semibold">{plan.period}</p>
609:                     </div>
610: 
611:                     <div className="py-6 border-y border-slate-100">
612:                       {plan.price === 'Sob Consulta' ? (
613:                         <div className="text-[1.75rem] font-extrabold text-[#0B1532] font-display tracking-tight leading-none">
614:                           Projeto à Medida
615:                         </div>
616:                       ) : (
617:                         <div className="flex items-baseline gap-1.5">
618:                           <span className="text-[15px] text-slate-500 font-bold">MZN</span>
619:                           <span className="text-[3rem] leading-none font-black text-[#0B1532] font-display tracking-tighter">{plan.price}</span>
620:                         </div>
621:                       )}
622:                     </div>
623: 
624:                     <ul className="space-y-4">
625:                       {plan.features.map((feature) => (
626:                         <li key={feature} className="flex items-start gap-3.5 text-[13px] text-[#2D3F5F] font-medium">
627:                           <Check size={18} className="text-[#0A6CFF] shrink-0 stroke-[3]" />
628:                           <span className="leading-relaxed">{feature}</span>
629:                         </li>
630:                       ))}
631:                     </ul>
632:                   </div>
633: 
634:                   <button
635:                     className={`mt-10 w-full py-4.5 rounded-full font-bold text-[13px] uppercase tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer ${
636:                       plan.highlight
637:                         ? 'bg-[#0A6CFF] hover:bg-[#0052CC] text-white shadow-[0_8px_24px_rgba(10,108,255,0.3)] hover:shadow-[0_12px_28px_rgba(10,108,255,0.4)] hover:-translate-y-0.5'
638:                         : 'bg-white border border-slate-200 text-[#0B1532] hover:bg-slate-50 hover:border-slate-300'
639:                     }`}
640:                     onClick={openContact}
641:                   >
642:                     {plan.cta}
643:                     <ArrowRight size={16} />
644:                   </button>
645:                 </article>
646:               ))}
647:             </div>
648: 
649:           </div>
650:         </section>
651: 
652:         {/* ============ FINAL CLOSING CTA ============ */}
653:         <section className="py-24 px-6 bg-[#F7F9FF] border-t border-slate-200">
654:           <div className="max-w-5xl mx-auto rounded-[3rem] bg-white border border-slate-100 p-10 sm:p-20 text-center space-y-10 relative overflow-hidden shadow-[0_24px_80px_-12px_rgba(11,21,50,0.06)]">
655:             <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#0A6CFF]/[0.03] rounded-full blur-[100px] pointer-events-none" />
656: 
657:             <div className="relative z-10 space-y-8">
658:               <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#EBF3FF] border border-[#0A6CFF]/10 text-[#0A6CFF] text-[11px] font-bold uppercase tracking-widest">
659:                 <Sparkles size={14} className="text-[#0A6CFF]" />
660:                 Comece Agora
661:               </span>
662: 
663:               <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0B1532] font-display tracking-tight max-w-3xl mx-auto leading-tight">
664:                 Pronto para transformar a sua presença digital num ativo rentável?
665:               </h2>
666: 
667:               <p className="text-base sm:text-lg text-[#5B6F8C] max-w-2xl mx-auto leading-relaxed">
668:                 Pare de perder oportunidades para a concorrência. Agende uma conversa com um especialista e receba uma avaliação técnica gratuita.
669:               </p>
670: 
671:               <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
672:                 <button
673:                   className="px-10 py-5 rounded-full bg-[#0A6CFF] hover:bg-[#0052CC] text-white font-bold text-[15px] shadow-[0_8px_24px_rgba(10,108,255,0.3)] hover:shadow-[0_12px_28px_rgba(10,108,255,0.4)] hover:-translate-y-0.5 transition-all flex items-center justify-center gap-3 cursor-pointer w-full sm:w-auto"
674:                   onClick={openContact}
675:                 >
676:                   <Zap size={18} />
677:                   Falar Sobre o Meu Projeto
678:                   <ArrowRight size={18} />
679:                 </button>
680:               </div>
681: 
682:               <div className="pt-8 border-t border-slate-100 flex flex-wrap items-center justify-center gap-8 text-[11px] font-bold uppercase tracking-widest text-slate-500">
683:                 <div className="flex items-center gap-2">
684:                   <ShieldCheck size={18} className="text-emerald-500" />
685:                   <span>Sem compromisso prévio</span>
686:                 </div>
687:                 <div className="hidden sm:block w-px h-4 bg-slate-200" />
688:                 <div className="flex items-center gap-2">
689:                   <Clock3 size={18} className="text-[#0A6CFF]" />
690:                   <span>Resposta em &lt; 24h</span>
691:                 </div>
692:               </div>
693:             </div>
694: 
695:           </div>
696:         </section>
697: 
698:       </main>
699: 
700:       <Footer />
701:       <OceanBot />
702:     </div>
703:   );
704: };
705: 
706: export default ServiceDetail;
The above content shows the entire, complete file contents of the requested file.
