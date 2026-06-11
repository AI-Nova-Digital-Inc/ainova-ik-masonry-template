import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X, Phone, CheckCircle2, Hammer, Wrench, Castle, ArrowUpToLine, AlignVerticalSpaceAround, ShieldCheck, ThumbsUp, Brush, Building, HardHat } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, delay }}
  >
    {children}
  </motion.div>
);

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-primary selection:text-primary-foreground">
      {/* 1. Top contact bar */}
      <div className="bg-primary text-primary-foreground text-xs font-medium py-2.5 px-4 flex flex-col sm:flex-row justify-between items-center z-50 relative border-b border-primary/30">
        <div className="flex items-center space-x-2">
          <span className="font-semibold tracking-widest uppercase">I.K MASONRY</span>
          <span className="hidden sm:inline opacity-40">|</span>
          <span className="hidden sm:inline">Bricklayer & Masonry Contractor</span>
        </div>
        <div className="flex items-center space-x-4 mt-2 sm:mt-0">
          <a href="tel:5195204922" className="flex items-center font-bold hover:text-white/80 transition-colors hover:underline">
            <Phone className="w-3 h-3 mr-1" />
            519-520-4922
          </a>
          <span className="hidden sm:inline opacity-40">|</span>
          <span className="font-semibold uppercase tracking-wider text-[10px]">Free Estimates</span>
        </div>
      </div>

      {/* 2. Sticky navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled || mobileMenuOpen ? "bg-[#0a0a0a]/95 backdrop-blur-xl border-b border-border shadow-lg py-4" : "bg-transparent py-6"
        } ${!isScrolled && !mobileMenuOpen ? "mt-8" : "mt-0"}`}
      >
        <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
          <button onClick={() => scrollTo("hero")} className="text-2xl font-black tracking-tighter text-foreground flex items-center gap-2">
            <div className="w-9 h-9 bg-primary flex items-center justify-center text-white rounded-none border border-primary">
              IK
            </div>
            MASONRY
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollTo("services")} className="uppercase text-xs tracking-widest font-medium hover:text-primary transition-colors">Services</button>
            <button onClick={() => scrollTo("about")} className="uppercase text-xs tracking-widest font-medium hover:text-primary transition-colors">About</button>
            <button onClick={() => scrollTo("work")} className="uppercase text-xs tracking-widest font-medium hover:text-primary transition-colors">Work</button>
            <button onClick={() => scrollTo("reviews")} className="uppercase text-xs tracking-widest font-medium hover:text-primary transition-colors">Reviews</button>
            <button onClick={() => scrollTo("contact")} className="uppercase text-xs tracking-widest font-medium hover:text-primary transition-colors">Contact</button>
            <Button asChild size="sm" className="font-bold tracking-widest uppercase rounded-none hover:shadow-[0_0_20px_rgba(176,49,26,0.4)] transition-shadow">
              <a href="tel:5195204922">
                CALL NOW
              </a>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-foreground min-w-[44px] min-h-[44px] flex items-center justify-center" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-[#080808] border-b border-border shadow-xl p-4 flex flex-col md:hidden min-h-screen">
            <button onClick={() => scrollTo("services")} className="text-left text-2xl font-display tracking-wide p-4 border-b border-white/10 hover:text-primary">Services</button>
            <button onClick={() => scrollTo("about")} className="text-left text-2xl font-display tracking-wide p-4 border-b border-white/10 hover:text-primary">About</button>
            <button onClick={() => scrollTo("work")} className="text-left text-2xl font-display tracking-wide p-4 border-b border-white/10 hover:text-primary">Work</button>
            <button onClick={() => scrollTo("reviews")} className="text-left text-2xl font-display tracking-wide p-4 border-b border-white/10 hover:text-primary">Reviews</button>
            <button onClick={() => scrollTo("contact")} className="text-left text-2xl font-display tracking-wide p-4 border-b border-white/10 hover:text-primary">Contact</button>
            <div className="mt-8 px-4">
              <Button asChild className="w-full font-bold tracking-widest uppercase rounded-none h-14 hover:shadow-[0_0_20px_rgba(176,49,26,0.4)]">
                <a href="tel:5195204922">CALL 519-520-4922</a>
              </Button>
            </div>
          </div>
        )}
      </nav>

      {/* 3. Hero section */}
      <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero.png" 
            alt="Professional bricklaying and masonry" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-8 relative z-10 py-16 md:py-24">
          <div className="max-w-3xl">
            <FadeIn>
              <div className="inline-block text-primary-foreground text-xs font-bold tracking-widest uppercase mb-8 border-l-2 border-primary pl-3 text-white">
                Ontario's Premier Masonry Experts
              </div>
              <h1 className="font-display text-6xl md:text-8xl lg:text-[110px] tracking-wide leading-[0.95] mb-8 text-white drop-shadow-lg">
                Professional <span className="text-primary italic">Bricklaying</span> & Masonry Services
              </h1>
              <p className="text-base md:text-lg text-gray-400 mb-10 max-w-xl leading-relaxed">
                Brick, stone, repairs, steps, walls, and custom masonry work completed with clean craftsmanship and lasting curb appeal. We do the job right.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-16">
                <Button asChild size="lg" className="h-14 px-10 rounded-none uppercase tracking-widest font-bold shadow-[0_4px_20px_rgba(176,49,26,0.5)] hover:shadow-[0_4px_30px_rgba(176,49,26,0.7)] transition-all">
                  <a href="tel:5195204922">
                    <Phone className="mr-2 h-5 w-5" /> CALL NOW
                  </a>
                </Button>
                <Button onClick={() => scrollTo("contact")} variant="outline" size="lg" className="h-14 px-10 rounded-none bg-transparent border-2 border-white/60 text-white hover:bg-white hover:text-black uppercase tracking-widest font-bold transition-all">
                  GET FREE ESTIMATE
                </Button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-white/10">
                {[
                  "Bricklaying Specialist",
                  "Masonry Repairs",
                  "Residential & Commercial",
                  "Free Estimates"
                ].map((badge, i) => (
                  <div key={i} className="flex items-center text-[11px] text-gray-300 font-medium uppercase tracking-widest">
                    <CheckCircle2 className="w-3 h-3 text-primary mr-2 flex-shrink-0" />
                    <span>{badge}</span>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 4. Problem/Solution section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-[#0d0d0d] to-background relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <div className="relative rounded-lg overflow-hidden ring-1 ring-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.8)] group">
                <img 
                  src="/problem-solution.png" 
                  alt="Masonry detail before and after" 
                  className="w-full h-auto aspect-4/3 object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <h2 className="font-display text-4xl md:text-5xl tracking-wide mb-6">
                Cracked bricks and aging masonry don't just look bad — they threaten your property's value.
              </h2>
              <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
                Whether it's crumbling mortar, damaged steps, a leaning retaining wall, or a contractor who never called you back — poor masonry work is stressful. You need a contractor who respects your time and property.
              </p>
              
              <div className="space-y-8 relative">
                <div className="text-[120px] font-display text-white/[0.03] absolute -top-16 -left-10 pointer-events-none tracking-wide select-none">
                  MASONRY
                </div>
                
                <div className="flex gap-6 items-start relative z-10">
                  <div className="w-1 bg-primary self-stretch rounded-full mt-2 mb-2"></div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                      <Brush className="text-primary w-5 h-5" />
                      Clean, Detail-Focused Work
                    </h3>
                    <p className="text-muted-foreground">We leave the job site cleaner than we found it. No mortar splashes, no debris left behind. Just pristine brickwork.</p>
                  </div>
                </div>
                
                <div className="flex gap-6 items-start relative z-10">
                  <div className="w-1 bg-primary self-stretch rounded-full mt-2 mb-2"></div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                      <HardHat className="text-primary w-5 h-5" />
                      Professional & Reliable
                    </h3>
                    <p className="text-muted-foreground">We show up when we say we will, provide honest estimates without hidden fees, and communicate throughout the project.</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 5. Services section */}
      <section id="services" className="py-16 md:py-24 bg-[#080808]">
        <div className="container mx-auto px-4 md:px-8">
          <FadeIn>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-xs font-bold text-primary tracking-widest uppercase mb-4">Our Expertise</h2>
              <h3 className="font-display text-5xl md:text-6xl tracking-wide mb-6">Premium Masonry Services</h3>
              <p className="text-lg text-muted-foreground">
                From structural repairs to brand new architectural features, we deliver exceptional craftsmanship across all masonry disciplines.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Bricklaying",
                desc: "New construction, additions, and custom brick features built with precision and perfect structural integrity.",
                icon: <AlignVerticalSpaceAround className="w-10 h-10" />
              },
              {
                title: "Brick Repair",
                desc: "Tuckpointing, spalling repair, and seamless brick replacement that perfectly matches your existing masonry.",
                icon: <Wrench className="w-10 h-10" />
              },
              {
                title: "Stone Masonry",
                desc: "Natural and manufactured stone veneer, feature walls, and custom stonework for elevated exterior and interior spaces.",
                icon: <Castle className="w-10 h-10" />
              },
              {
                title: "Chimney Repair",
                desc: "Crown replacement, flashing repair, rebuilding, and parging to restore safety and function to your chimney.",
                icon: <ArrowUpToLine className="w-10 h-10" />
              },
              {
                title: "Steps & Porches",
                desc: "Safe, durable, and beautiful masonry entryways that dramatically improve the curb appeal of your property.",
                icon: <Hammer className="w-10 h-10" />
              },
              {
                title: "Retaining Walls",
                desc: "Engineered stone and block retaining walls that manage grade changes while adding aesthetic value to your landscape.",
                icon: <ShieldCheck className="w-10 h-10" />
              }
            ].map((service, idx) => (
              <FadeIn key={idx} delay={idx * 0.1}>
                <div className="h-full border-t-2 border-t-primary border-x-0 border-b-0 bg-[#111] p-8 hover:bg-[#161616] transition-all duration-300 group cursor-default">
                  <div className="text-primary mb-6 group-hover:scale-110 transition-transform duration-300 transform origin-left">
                    {service.icon}
                  </div>
                  <h4 className="font-display text-2xl tracking-wide text-white group-hover:text-primary transition-colors mb-3 group-hover:-translate-y-[2px]">{service.title}</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 6. About section */}
      <section id="about" className="py-16 md:py-24 bg-[#0d0d0d] border-y border-white/5">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <h2 className="text-xs font-bold text-primary tracking-widest uppercase mb-4">About I.K Masonry</h2>
              <h3 className="font-display text-5xl md:text-6xl tracking-wide mb-6">Craftsmanship Built on Integrity</h3>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                At I.K Masonry, we believe that good brickwork is a combination of quality materials, extensive knowledge, and an unwavering commitment to doing things right. We don't take shortcuts.
              </p>
              <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
                Serving homeowners and commercial property owners across Ontario, we tackle every project — from minor brick repairs to extensive stonework — with the same level of professionalism. Our strong communication means you're never left wondering about the status of your project, and our strict site-cleanliness standards mean we respect your property as if it were our own.
              </p>
              <Button onClick={() => scrollTo("contact")} variant="default" size="lg" className="rounded-none h-14 px-8 uppercase tracking-widest font-bold shadow-[0_4px_20px_rgba(176,49,26,0.4)] hover:shadow-[0_4px_30px_rgba(176,49,26,0.6)]">
                DISCUSS YOUR PROJECT
              </Button>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <div className="relative">
                <div className="absolute -inset-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/30 to-transparent blur-2xl opacity-60"></div>
                <img 
                  src="/about-mason.png" 
                  alt="Skilled mason at work" 
                  className="relative w-full h-auto aspect-4/3 object-cover shadow-[0_40px_100px_rgba(0,0,0,0.9)] border border-white/10 grayscale-[20%] hover:grayscale-0 transition-all duration-500"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 7. Gallery / Recent Work section */}
      <section id="work" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <FadeIn>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
              <div className="max-w-2xl">
                <h2 className="text-xs font-bold text-primary tracking-widest uppercase mb-4">Our Portfolio</h2>
                <h3 className="font-display text-5xl md:text-6xl tracking-wide">Recent Projects</h3>
              </div>
              <Button variant="outline" onClick={() => scrollTo("contact")} className="rounded-none uppercase tracking-widest font-bold border-white/20">
                Get a Quote
              </Button>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {[
              { src: "/gallery-1.png", label: "Bricklaying Project" },
              { src: "/gallery-2.png", label: "Brick Repair Work" },
              { src: "/gallery-3.png", label: "Stone Feature Wall" },
              { src: "/gallery-4.png", label: "Chimney Restoration" },
              { src: "/gallery-5.png", label: "Front Step Masonry" },
              { src: "/gallery-6.png", label: "Retaining Wall Build" },
            ].map((img, idx) => (
              <FadeIn key={idx} delay={idx * 0.1}>
                <div className="group relative overflow-hidden aspect-4/3 bg-[#111] cursor-pointer">
                  <img 
                    src={img.src} 
                    alt={img.label} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                    <div className="w-8 h-[2px] bg-primary mb-4 transform -translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500 delay-100"></div>
                    <span className="text-primary font-bold text-[10px] tracking-widest uppercase mb-2">Masonry Work</span>
                    <h4 className="font-display text-2xl tracking-wide text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-300">{img.label}</h4>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Why Choose I.K Masonry section */}
      <section className="py-0 bg-[#0a0a0a] text-primary-foreground border-y border-white/5">
        <div className="grid grid-cols-1 sm:grid-cols-2 text-left">
          <div className="relative p-12 md:p-16 border-l-4 border-primary border-b border-white/5 sm:border-r overflow-hidden group">
            <div className="font-display text-[80px] text-white/5 absolute right-8 top-8 leading-none pointer-events-none transition-transform group-hover:scale-110 duration-700">01</div>
            <div className="flex items-start gap-6 relative z-10">
              <div className="w-12 h-12 rounded-none border border-white/20 flex items-center justify-center flex-shrink-0 bg-black/50 text-primary">
                <ThumbsUp className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-display tracking-wide text-2xl mb-2 text-white">Clear Estimates</h4>
                <p className="text-white/60 text-sm leading-relaxed">Honest pricing with no hidden surprises. We value transparency.</p>
              </div>
            </div>
          </div>
          <div className="relative p-12 md:p-16 border-l-4 border-primary border-b border-white/5 overflow-hidden group">
            <div className="font-display text-[80px] text-white/5 absolute right-8 top-8 leading-none pointer-events-none transition-transform group-hover:scale-110 duration-700">02</div>
            <div className="flex items-start gap-6 relative z-10">
              <div className="w-12 h-12 rounded-none border border-white/20 flex items-center justify-center flex-shrink-0 bg-black/50 text-primary">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-display tracking-wide text-2xl mb-2 text-white">Quality Craftsmanship</h4>
                <p className="text-white/60 text-sm leading-relaxed">Built to last, adhering to strict standards and building codes.</p>
              </div>
            </div>
          </div>
          <div className="relative p-12 md:p-16 border-l-4 border-primary border-b sm:border-b-0 border-white/5 sm:border-r overflow-hidden group">
            <div className="font-display text-[80px] text-white/5 absolute right-8 top-8 leading-none pointer-events-none transition-transform group-hover:scale-110 duration-700">03</div>
            <div className="flex items-start gap-6 relative z-10">
              <div className="w-12 h-12 rounded-none border border-white/20 flex items-center justify-center flex-shrink-0 bg-black/50 text-primary">
                <Brush className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-display tracking-wide text-2xl mb-2 text-white">Clean Job Sites</h4>
                <p className="text-white/60 text-sm leading-relaxed">We respect your property start to finish and clean up completely.</p>
              </div>
            </div>
          </div>
          <div className="relative p-12 md:p-16 border-l-4 border-primary overflow-hidden group">
            <div className="font-display text-[80px] text-white/5 absolute right-8 top-8 leading-none pointer-events-none transition-transform group-hover:scale-110 duration-700">04</div>
            <div className="flex items-start gap-6 relative z-10">
              <div className="w-12 h-12 rounded-none border border-white/20 flex items-center justify-center flex-shrink-0 bg-black/50 text-primary">
                <Building className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-display tracking-wide text-2xl mb-2 text-white">Reliable Service</h4>
                <p className="text-white/60 text-sm leading-relaxed">Local experts who show up on time and communicate effectively.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Reviews section */}
      <section id="reviews" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <FadeIn>
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-xs font-bold text-primary tracking-widest uppercase mb-4">Client Feedback</h2>
              <h3 className="font-display text-5xl md:text-6xl tracking-wide">What Property Owners Say</h3>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                text: "I.K Masonry repaired our crumbling front steps and rebuilt the retaining wall. The difference is night and day. The team was incredibly professional, arrived on time every day, and left the site spotless.",
                name: "Mark T.",
                location: "Homeowner"
              },
              {
                text: "Finding a reliable contractor is hard, but I.K Masonry exceeded our expectations. The quote was clear, the communication was excellent, and the brickwork on our new addition seamlessly matches the original 1980s house.",
                name: "Sarah L.",
                location: "Homeowner"
              },
              {
                text: "We hired them to restore a large damaged chimney on our commercial property. Very impressed with the safety protocols, the quality of the mortar work, and how they handled the entire process. Highly recommended.",
                name: "David W.",
                location: "Property Manager"
              }
            ].map((review, idx) => (
              <FadeIn key={idx} delay={idx * 0.1}>
                <div className="h-full bg-[#0e0e0e] border border-white/5 p-10 relative">
                  <div className="font-display text-[120px] text-primary/20 leading-none absolute -top-8 left-6">"</div>
                  <div className="relative z-10 pt-4">
                    <div className="flex mb-8 gap-1">
                      {[1,2,3,4,5].map(star => (
                        <svg key={star} className="w-4 h-4 text-primary fill-current" viewBox="0 0 24 24">
                          <path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z" />
                        </svg>
                      ))}
                    </div>
                    <p className="text-gray-400 mb-10 leading-relaxed text-sm md:text-base">"{review.text}"</p>
                    <div className="mt-auto">
                      <div className="font-display text-xl tracking-wide text-white">{review.name}</div>
                      <div className="text-xs uppercase tracking-widest text-primary mt-1">{review.location}</div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Final CTA section */}
      <section className="py-24 md:py-32 relative overflow-hidden bg-black border-y border-white/5">
        <img src="/hero.png" className="absolute inset-0 w-full h-full object-cover opacity-10" alt="Background" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black"></div>
        <div className="container mx-auto px-4 md:px-8 relative z-10 text-center">
          <FadeIn>
            <h2 className="font-display text-5xl md:text-7xl lg:text-8xl tracking-wide mb-8 text-white">Need Reliable Brick<br/>or Masonry Work?</h2>
            <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
              Call I.K Masonry today for bricklaying, repairs, stonework, steps, walls, and custom masonry projects.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button asChild size="lg" className="h-14 px-10 rounded-none uppercase tracking-widest font-bold shadow-[0_4px_20px_rgba(176,49,26,0.5)] hover:shadow-[0_4px_30px_rgba(176,49,26,0.7)]">
                <a href="tel:5195204922">CALL 519-520-4922</a>
              </Button>
              <Button onClick={() => scrollTo("contact")} variant="outline" size="lg" className="h-14 px-10 rounded-none bg-transparent border-2 border-white/60 text-white hover:bg-white hover:text-black uppercase tracking-widest font-bold">
                REQUEST FREE ESTIMATE
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 11. Contact section */}
      <section id="contact" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <FadeIn>
              <h2 className="text-xs font-bold text-primary tracking-widest uppercase mb-4">Get in Touch</h2>
              <h3 className="font-display text-5xl md:text-6xl tracking-wide mb-6">Request a Free Estimate</h3>
              <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
                Ready to start your masonry project or need professional repairs? Contact us today for a straightforward, no-obligation quote.
              </p>
              
              <div className="space-y-8 mb-8">
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 rounded-none bg-[#111] border border-white/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div className="pt-1">
                    <div className="text-xs tracking-widest uppercase text-muted-foreground mb-1">Call Us Directly</div>
                    <a href="tel:5195204922" className="text-2xl font-bold hover:text-primary transition-colors">519-520-4922</a>
                  </div>
                </div>
                
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 rounded-none bg-[#111] border border-white/10 flex items-center justify-center flex-shrink-0">
                    <Building className="w-5 h-5 text-primary" />
                  </div>
                  <div className="pt-1">
                    <div className="text-xs tracking-widest uppercase text-muted-foreground mb-1">Service Area</div>
                    <div className="text-xl font-medium">Ontario & Surrounding Areas</div>
                  </div>
                </div>
              </div>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <div className="bg-[#0e0e0e] border border-white/10 p-8 md:p-10">
                <h4 className="font-display text-3xl tracking-wide mb-8">Project Details</h4>
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-medium text-gray-400 uppercase tracking-widest">Name</label>
                      <Input placeholder="Your full name" className="rounded-none bg-[#151515] border-white/15 focus:border-primary h-12" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-medium text-gray-400 uppercase tracking-widest">Phone</label>
                      <Input placeholder="Your phone number" className="rounded-none bg-[#151515] border-white/15 focus:border-primary h-12" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-gray-400 uppercase tracking-widest">Email</label>
                    <Input type="email" placeholder="Your email address" className="rounded-none bg-[#151515] border-white/15 focus:border-primary h-12" />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-gray-400 uppercase tracking-widest">Service Needed</label>
                    <Select>
                      <SelectTrigger className="rounded-none bg-[#151515] border-white/15 focus:border-primary h-12">
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="bricklaying">Bricklaying</SelectItem>
                        <SelectItem value="repair">Brick/Masonry Repair</SelectItem>
                        <SelectItem value="stone">Stone Masonry</SelectItem>
                        <SelectItem value="chimney">Chimney Repair</SelectItem>
                        <SelectItem value="steps">Steps & Porches</SelectItem>
                        <SelectItem value="retaining">Retaining Walls</SelectItem>
                        <SelectItem value="other">Other / Custom</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-gray-400 uppercase tracking-widest">Project Description</label>
                    <Textarea placeholder="Tell us a bit about what you need done..." className="min-h-[140px] rounded-none bg-[#151515] border-white/15 focus:border-primary resize-y" />
                  </div>
                  
                  <Button type="submit" className="w-full h-14 rounded-none font-bold tracking-widest uppercase mt-4 shadow-[0_4px_20px_rgba(176,49,26,0.3)] hover:shadow-[0_4px_30px_rgba(176,49,26,0.5)]">
                    SUBMIT REQUEST
                  </Button>
                </form>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 12. Footer */}
      <footer className="bg-[#050505] border-t border-white/5 py-12">
        <div className="container mx-auto px-4 md:px-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <div className="font-display text-2xl tracking-widest text-foreground flex items-center justify-center md:justify-start gap-3 mb-3">
              <div className="w-8 h-8 rounded-none border border-primary/50 flex items-center justify-center text-white text-xs bg-primary/10">
                IK
              </div>
              MASONRY
            </div>
            <p className="text-muted-foreground text-xs uppercase tracking-widest">Bricklayer & Masonry Contractor</p>
          </div>
          
          <div className="flex flex-col items-center md:items-end">
            <a href="tel:5195204922" className="text-lg font-bold hover:text-primary transition-colors mb-3">519-520-4922</a>
            <p className="text-[11px] text-gray-600 tracking-widest uppercase">&copy; {new Date().getFullYear()} I.K Masonry. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}