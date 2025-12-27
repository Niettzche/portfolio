import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Server, Code2,Cpu } from 'lucide-react';
import { projects } from '../data/projects';
import UwU from '../components/UwU';

const Home = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;
  const observerRef = useRef(null);
  
  // Pagination Logic
  const totalPages = Math.ceil(projects.length / itemsPerPage);
  const currentProjects = projects.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Scroll Reveal Logic (Re-implemented for React)
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    observerRef.current = observer;
    
    // Select elements after render
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, [currentPage]); // Re-run when page changes

  const changePage = (direction) => {
    const nextPage = currentPage + direction;
    if (nextPage >= 1 && nextPage <= totalPages) {
      setCurrentPage(nextPage);
      // Smooth scroll to work section
      document.getElementById('work').scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-screen-xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="text-xl font-medium tracking-tight">mar1o<span className="text-subtle">.com</span></Link>
          <div className="flex gap-8 text-sm font-medium text-subtle">
            <a href="#work" className="hover:text-white transition-colors">Work</a>
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      <section className="min-h-[90vh] flex flex-col justify-center px-6 pt-20">
        <div className="max-w-screen-xl mx-auto w-full">
            <div className="max-w-3xl reveal">
                <span className="inline-block px-3 py-1 mb-6 border border-white/10 rounded-full text-xs font-mono text-subtle bg-white/5">
                    Available for projects
                </span>
                <h1 className="text-6xl md:text-8xl font-medium tracking-tighter leading-[1.1] mb-8">
                    <span className="inline-block animate-blur-slide opacity-0 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60" style={{animationDelay: '0.1s'}}>Systems Architect</span>
                    <span className="inline-block animate-blur-slide opacity-0 text-subtle align-middle text-4xl md:text-6xl" style={{animationDelay: '0.3s'}}>&</span><br/>
                    <span className="inline-block animate-blur-slide opacity-0 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60" style={{animationDelay: '0.4s'}}>Tech Lead.</span>
                </h1>
                <p className="text-xl text-subtle max-w-xl leading-relaxed font-light">
                    I bridge the gap between low-level infrastructure and high-level product design. Specializing in Python, React, and Linux systems.
                </p>
                
                <div className="mt-12 flex gap-6">
                    <a href="#work" className="px-8 py-4 bg-white text-black font-medium rounded hover:bg-white/90 transition-colors">
                        View Selected Works
                    </a>
                    <a href="#contact" className="px-8 py-4 border border-white/10 rounded hover:border-white hover:bg-white/5 transition-colors">
                        Get in Touch
                    </a>
                </div>
            </div>
        </div>
      </section>

      <section id="work" className="py-32 border-t border-white/5">
        <div className="max-w-screen-xl mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 reveal">
                <h2 className="text-4xl font-medium tracking-tight">Selected Projects</h2>
                <p className="text-subtle mt-4 md:mt-0 max-w-sm text-right">
                    Hover cards to preview interaction.<br/>
                    <span className="text-xs opacity-50">Focus on RAG, Multi-tenancy, and Data Layers.</span>
                </p>
            </div>

            <div id="projects-grid" className="grid grid-cols-1 md:grid-cols-2 gap-8 min-h-[500px]">
                {currentProjects.map((project, index) => {
                    const isFeatured = project.type === 'featured';
                    const colSpan = isFeatured ? 'md:col-span-2' : 'md:col-span-1';
                    const aspectRatio = isFeatured ? 'aspect-video' : 'aspect-[4/3]';
                    
                    return (
                        <div key={project.id} className={`group project-card cursor-pointer reveal ${colSpan}`} style={{transitionDelay: `${index * 100}ms`}}>
                            <div className={`video-container w-full ${aspectRatio} rounded-lg border border-white/10 relative overflow-hidden bg-offblack`}>
                                {project.video ? (
                                    <video className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500" 
                                           loop muted playsInline autoPlay poster={project.poster || undefined}>
                                        <source src={project.video} type="video/mp4" />
                                    </video>
                                ) : (
                                    <UwU />
                                )}
                            </div>
                            
                            <div className={isFeatured ? "mt-6 flex justify-between items-start" : "mt-4"}>
                                <div>
                                    <h3 className={isFeatured ? "text-2xl font-medium mb-2" : "text-xl font-medium mb-1"}>{project.title}</h3>
                                    <p className={isFeatured ? "text-subtle max-w-lg mb-4" : "text-sm text-subtle mb-3"}>{project.description}</p>
                                    <div className={`flex ${isFeatured ? "gap-3 text-xs" : "gap-2 text-[10px]"} font-mono text-subtle`}>
                                        {project.tags.map(tag => <span key={tag} className="px-2 py-1 bg-white/5 rounded">{tag}</span>)}
                                    </div>
                                </div>
                                {isFeatured && (
                                    <Link to={`/project/${project.id}`} className="p-3 border border-white/10 rounded-full hover:bg-white hover:text-black transition-all">
                                        <ArrowUpRight className="w-5 h-5" />
                                    </Link>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>

            <div id="pagination-controls" className="mt-16 flex justify-center items-center gap-6 text-sm font-mono text-subtle transition-opacity duration-500">
                <button 
                    onClick={() => changePage(-1)} 
                    disabled={currentPage === 1}
                    className="px-4 py-2 border border-white/10 rounded hover:bg-white hover:text-black hover:border-white transition-all disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-subtle disabled:cursor-not-allowed">
                    &larr; Prev
                </button>
                <span>Page {currentPage} of {totalPages}</span>
                <button 
                    onClick={() => changePage(1)} 
                    disabled={currentPage === totalPages}
                    className="px-4 py-2 border border-white/10 rounded hover:bg-white hover:text-black hover:border-white transition-all disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-subtle disabled:cursor-not-allowed">
                    Next &rarr;
                </button>
            </div>
        </div>
      </section>

      <section id="about" className="py-32 border-t border-white/5 bg-offblack">
        <div className="max-w-screen-xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 reveal">
            <div>
                <h2 className="text-3xl font-medium mb-6">Technical Arsenal</h2>
                <p className="text-subtle leading-relaxed">
                    My expertise isn't just in writing code, but in architecting the environment it runs in. 
                    I advocate for self-hosting and full ownership of the stack.
                </p>
                <div className="mt-8 flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-xs font-mono text-subtle">System: Arch Linux / Debian</span>
                </div>
            </div>

            <div className="md:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-8">
                <div>
                    <h4 className="text-white font-medium mb-4 flex items-center gap-2"><Server className="w-4 h-4" /> Core / Infra</h4>
                    <ul className="space-y-2 text-sm text-subtle">
                        <li className="border-b border-white/5 pb-1">Linux (Debian/Arch)</li>
                        <li className="border-b border-white/5 pb-1">Nginx (Reverse Proxy)</li>
                        <li className="border-b border-white/5 pb-1">Cloudflare (DNS/TLS)</li>
                        <li className="border-b border-white/5 pb-1">Self-hosted Mail</li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-white font-medium mb-4 flex items-center gap-2"><Code2 className="w-4 h-4" /> Backend</h4>
                    <ul className="space-y-2 text-sm text-subtle">
                        <li className="border-b border-white/5 pb-1">Python 3</li>
                        <li className="border-b border-white/5 pb-1">Flask / Gunicorn</li>
                        <li className="border-b border-white/5 pb-1">MariaDB (SQL)</li>
                        <li className="border-b border-white/5 pb-1">REST APIs</li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-white font-medium mb-4 flex items-center gap-2"><Cpu className="w-4 h-4" /> AI & Frontend</h4>
                    <ul className="space-y-2 text-sm text-subtle">
                        <li className="border-b border-white/5 pb-1">React / Tailwind</li>
                        <li className="border-b border-white/5 pb-1">RAG Implementation</li>
                        <li className="border-b border-white/5 pb-1">Embeddings</li>
                        <li className="border-b border-white/5 pb-1">Data Modeling</li>
                    </ul>
                </div>
            </div>
        </div>
      </section>

      <section id="contact" className="py-32 border-t border-white/5">
        <div className="max-w-screen-xl mx-auto px-6">
            <div className="max-w-2xl reveal">
                <h2 className="text-4xl font-medium mb-8">Let's build something robust.</h2>
                <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-mono text-subtle uppercase">Name</label>
                            <input type="text" className="w-full bg-transparent border-b border-border py-2 focus:border-white outline-none transition-colors" placeholder="John Doe" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-mono text-subtle uppercase">Email</label>
                            <input type="email" className="w-full bg-transparent border-b border-border py-2 focus:border-white outline-none transition-colors" placeholder="john@example.com" />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-mono text-subtle uppercase">Project Details</label>
                        <textarea rows="4" className="w-full bg-transparent border-b border-border py-2 focus:border-white outline-none transition-colors resize-none" placeholder="Tell me about the architecture..."></textarea>
                    </div>
                    <button type="button" className="mt-4 px-8 py-4 bg-white text-black font-medium hover:bg-white/90 transition-colors w-full md:w-auto">
                        Send Message
                    </button>
                </form>

                <div className="mt-16 pt-8 border-t border-white/5 flex gap-8">
                    <a href="#" className="text-subtle hover:text-white transition-colors">GitHub</a>
                    <a href="#" className="text-subtle hover:text-white transition-colors">LinkedIn</a>
                    <a href="mailto:your@email.com" className="text-subtle hover:text-white transition-colors">Email</a>
                </div>
            </div>
        </div>
      </section>

      <footer className="py-8 text-center text-xs text-subtle font-mono opacity-50 reveal">
        &copy; 2025 Mario. Built with React & Tailwind. Hosted on Linux.
    </footer>
    </>
  );
};

export default Home;
