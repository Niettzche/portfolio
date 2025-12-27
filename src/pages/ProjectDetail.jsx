import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Github, ExternalLink, Layers, GitBranch, ArrowUpRight } from 'lucide-react';
import { projects } from '../data/projects';
import UwU from '../components/UwU';

const ProjectDetail = () => {
  const { id } = useParams();
  const project = projects.find(p => p.id === id);

  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Init reveal observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    setTimeout(() => {
        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    }, 100);

    return () => observer.disconnect();
  }, [id]);

  if (!project) {
    return <div className="min-h-screen flex items-center justify-center text-white">Project not found</div>;
  }

  // Find prev/next for footer nav
  const currentIndex = projects.findIndex(p => p.id === id);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  // Use fullDescription if available, else fallbacks
  const details = project.fullDescription || {
    role: "Tech Lead",
    year: "2024",
    status: "Production",
    stack: project.tags,
    features: ["Feature A", "Feature B"],
    challenge: "Description unavailable.",
    solution: "Description unavailable."
  };

  return (
    <>
        <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/5">
            <div className="max-w-screen-xl mx-auto px-6 h-20 flex items-center justify-between">
                <Link to="/" className="text-xl font-medium tracking-tight hover:opacity-70 transition-opacity">
                    &larr; <span className="ml-2">Back to Home</span>
                </Link>
                
                <div className="flex gap-4">
                    <a href="#" className="p-2 border border-white/10 rounded-full hover:bg-white hover:text-black transition-all" title="View Code">
                        <Github className="w-4 h-4" />
                    </a>
                    <a href="#" className="p-2 border border-white/10 rounded-full hover:bg-white hover:text-black transition-all" title="Live Demo">
                        <ExternalLink className="w-4 h-4" />
                    </a>
                </div>
            </div>
        </nav>

        <header className="pt-40 pb-20 px-6 border-b border-white/5">
            <div className="max-w-screen-xl mx-auto reveal">
                <div className="flex flex-col md:flex-row gap-12 justify-between items-end">
                    <div className="max-w-3xl">
                        <div className="flex gap-3 mb-6">
                            {project.tags.slice(0, 3).map(tag => (
                                <span key={tag} className="px-3 py-1 border border-white/10 rounded-full text-xs font-mono text-subtle">{tag}</span>
                            ))}
                        </div>
                        <h1 className="text-5xl md:text-7xl font-medium tracking-tighter mb-6">{project.title}</h1>
                        <p className="text-xl text-subtle leading-relaxed max-w-2xl mb-8">
                            {project.description}
                        </p>
                        
                        <a href="#" target="_blank" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-medium rounded hover:bg-white/90 transition-colors">
                            Visit Live Platform <ArrowUpRight className="w-4 h-4" />
                        </a>
                    </div>
                    
                    <div className="hidden md:block text-right text-subtle font-mono text-sm">
                        <p className="mb-1">Role: {details.role}</p>
                        <p className="mb-1">Year: {details.year}</p>
                        <p>Status: {details.status}</p>
                    </div>
                </div>
            </div>
        </header>

        <section className="px-6 py-12">
            <div className="max-w-screen-xl mx-auto reveal delay-100">
                <div className="w-full aspect-video rounded-lg border border-white/10 bg-offblack overflow-hidden relative">
                    {project.video ? (
                        <video className="w-full h-full object-cover" autoPlay loop muted playsInline>
                            <source src={project.video} type="video/mp4" />
                        </video>
                    ) : (
                        <UwU size="text-6xl md:text-8xl" />
                    )}
                </div>
            </div>
        </section>

        <section className="py-20 px-6">
            <div className="max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
                
                <div className="md:col-span-4 space-y-12 reveal delay-200">
                    <div className="md:hidden">
                        <h4 className="text-white font-medium mb-4 text-sm uppercase tracking-wide">Project Info</h4>
                        <ul className="space-y-2 text-sm text-subtle font-mono">
                            <li className="flex justify-between border-b border-white/5 pb-2"><span>Role</span> <span className="text-white">{details.role}</span></li>
                            <li className="flex justify-between border-b border-white/5 pb-2"><span>Timeline</span> <span className="text-white">3 Months</span></li>
                            <li className="flex justify-between border-b border-white/5 pb-2"><span>Stack</span> <span className="text-white">Full Stack</span></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-medium mb-4 flex items-center gap-2"><Layers className="w-4 h-4" /> Tech Stack</h4>
                        <div className="flex flex-wrap gap-2">
                            {details.stack.map(tech => (
                                <span key={tech} className="px-3 py-2 bg-white/5 rounded text-xs text-subtle">{tech}</span>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-medium mb-4 flex items-center gap-2"><GitBranch className="w-4 h-4" /> Key Features</h4>
                        <ul className="space-y-3 text-sm text-subtle list-disc list-inside">
                            {details.features.map((feature, i) => (
                                <li key={i}>{feature}</li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="md:col-span-8 prose reveal delay-300">
                    <h3>The Challenge</h3>
                    <p>{details.challenge}</p>

                    <h3>The Solution</h3>
                    <p>{details.solution}</p>
                </div>
            </div>
        </section>

        <section className="border-t border-white/5 py-20 bg-offblack">
            <div className="max-w-screen-xl mx-auto px-6 flex justify-between items-center reveal">
                {prevProject ? (
                    <Link to={`/project/${prevProject.id}`} className="group text-left">
                        <span className="block text-xs font-mono text-subtle mb-1 group-hover:text-white transition-colors">Previous</span>
                        <span className="text-xl md:text-2xl font-medium text-white">&larr; {prevProject.title}</span>
                    </Link>
                ) : <div></div>}
                
                {nextProject ? (
                    <Link to={`/project/${nextProject.id}`} className="group text-right">
                        <span className="block text-xs font-mono text-subtle mb-1 group-hover:text-white transition-colors">Next Project</span>
                        <span className="text-xl md:text-2xl font-medium text-white">{nextProject.title} &rarr;</span>
                    </Link>
                ) : <div></div>}
            </div>
        </section>

        <footer className="py-8 text-center text-xs text-subtle font-mono opacity-50 reveal">
            &copy; 2025 Mario. Systems Architect.
        </footer>
    </>
  );
};

export default ProjectDetail;
