import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Globe, Linkedin, Mail, Github, Calendar } from 'lucide-react';
import { motion } from 'motion/react';

interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  year: string;
}

const projects: Project[] = [
  {
    id: '1',
    title: 'Engineering the future of aging medicine. shohan',
    description: 'We unravel complex biology with optogenetics, chemistry, and AI for small molecule therapeutic discovery.',
    image: 'https://images.unsplash.com/photo-1759270223318-7752fdaaffd4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGdyZWVuJTIwbWVkaWNhbCUyMGJhY2tncm91bmR8ZW58MXx8fHwxNzYzOTc5MjgxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Platform', 'Company', 'Newsroom', 'Work With Us'],
    year: '2024'
  },
  {
    id: '2',
    title: 'Disrupting Industries / Uplifting Humanity',
    description: 'Strategic design for the next generation of tech giants.',
    image: 'https://images.unsplash.com/photo-1739476478221-d3bf1568453c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0eXBvZ3JhcGh5JTIwcG9zdGVyJTIwZGVzaWdufGVufDF8fHx8MTc2MzkwODkxNnww&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Design', 'Strategy'],
    year: '2023'
  },
  {
    id: '3',
    title: 'Society Studios',
    description: 'Architecture and interior design portfolio.',
    image: 'https://images.unsplash.com/photo-1549791084-5f78368b208b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwYXJjaGl0ZWN0dXJlfGVufDF8fHx8MTc2Mzk0NTY5Mnww&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Architecture', 'Web'],
    year: '2023'
  },
  {
    id: '4',
    title: 'Agency Growth',
    description: 'Scaling digital agencies through data-driven insights.',
    image: 'https://images.unsplash.com/photo-1592839961631-0351c10a0b47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWJzaXRlJTIwZGVzaWduJTIwYmxhY2slMjBhbmQlMjB3aGl0ZXxlbnwxfHx8fDE3NjM5NzkyODF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Marketing', 'Growth'],
    year: '2022'
  }
];

const PortfolioHero = () => {
  const [activeProject, setActiveProject] = useState(projects[0]);

  // Handle Enter key to "open" the project (just a console log or visual feedback for now)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter') {
        // Trigger visual feedback or navigation
        console.log('Enter pressed for project:', activeProject.title);
        const btn = document.getElementById('discover-btn');
        if (btn) {
            btn.click();
            btn.classList.add('scale-95');
            setTimeout(() => btn.classList.remove('scale-95'), 150);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-gray-300 font-sans selection:bg-white selection:text-black overflow-hidden flex flex-col">
      {/* Top Info Grid */}
      <div className="w-full p-6 md:p-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 text-xs uppercase tracking-wider border-b border-white/5 pb-10">
        
        {/* Column 1: INTRO */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2 text-[#666]">
            <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
            <h2>INTRO</h2>
          </div>
          
          <div className="flex flex-col gap-4">
            <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-800 grayscale hover:grayscale-0 transition-all duration-500">
              <img 
                src="https://images.unsplash.com/photo-1658702157657-cb67f8268f38?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMG9mJTIwbWFuJTIwd2l0aCUyMGdsYXNzZXN8ZW58MXx8fHwxNzYzOTc5MjgxfDA&ixlib=rb-4.1.0&q=80&w=1080" 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h1 className="text-white font-bold text-sm">Elliott Mangham</h1>
              <p className="text-gray-400">Creative Web Developer</p>
              <p className="text-gray-500">1995</p>
            </div>
            <div className="text-gray-500 normal-case">
              <p>Based in the United Kingdom</p>
              <p>Collaborating internationally</p>
            </div>
            <div className="flex gap-2 text-lg grayscale opacity-50">
              <span>🇬🇧</span>
              <span>🇺🇸</span>
              <span>🇨u0041</span>
              <span>🇪🇺</span>
            </div>
          </div>
        </div>

        {/* Column 2: POSITION */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2 text-[#666]">
            <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
            <h2>POSITION</h2>
          </div>
          <div className="flex flex-col gap-4">
            <div>
              <h3 className="text-white">Freelance</h3>
              <p className="text-gray-500">Trading as Code Resolution®</p>
              <p className="text-gray-500">Since 2018</p>
            </div>
            <div className="mt-2">
              <p className="text-gray-400">Revenue £1M+ ($1.34M)</p>
              <p className="text-gray-500">Avg. ~£12.5K per project</p>
            </div>
            <div className="mt-4 opacity-50">
              <h4 className="mb-2 text-[#666]">Previous</h4>
              <p>Show + Tell</p>
              <p>Creode</p>
              <p>In-House</p>
            </div>
          </div>
        </div>

        {/* Column 3: RECOGNITION */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2 text-[#666]">
            <span className="w-2 h-2 bg-indigo-500 rounded-full"></span>
            <h2>RECOGNITION</h2>
          </div>
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap gap-2 text-[10px] text-gray-500">
              <span className="border border-white/10 px-1 py-0.5 rounded">Awwwards</span>
              <span className="border border-white/10 px-1 py-0.5 rounded">CSSDA</span>
              <span className="border border-white/10 px-1 py-0.5 rounded">FWA</span>
              <span className="border border-white/10 px-1 py-0.5 rounded">GSAP</span>
            </div>
            <ul className="space-y-1 text-gray-400">
              <li><span className="text-white">13x</span> Site Of The Day</li>
              <li><span className="text-white">01x</span> Site Of The Week</li>
              <li><span className="text-white">02x</span> Site Of The Year (Nominated)</li>
              <li><span className="text-white">01x</span> Developers Award</li>
              <li><span className="text-white">05x</span> Mobile Excellence</li>
            </ul>
          </div>
        </div>

        {/* Column 4: BRANDS */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2 text-[#666]">
            <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
            <h2>BRANDS</h2>
          </div>
          <div className="flex flex-col gap-1 text-gray-400">
            <p className="hover:text-white transition-colors cursor-default">Disney</p>
            <p className="hover:text-white transition-colors cursor-default">Universal Music Group</p>
            <p className="hover:text-white transition-colors cursor-default">Warner Music Group</p>
            <p className="hover:text-white transition-colors cursor-default">Peugeot</p>
            <p className="hover:text-white transition-colors cursor-default">Vivienne Westwood</p>
            <p className="hover:text-white transition-colors cursor-default">Live Nation</p>
            <p className="hover:text-white transition-colors cursor-default">The Spectator</p>
          </div>
        </div>

        {/* Column 5: CONNECT */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2 text-[#666]">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            <h2>CONNECT</h2>
          </div>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1 text-gray-400">
              <a href="#" className="hover:text-white transition-colors flex items-center gap-2"><Linkedin size={12} /> LinkedIn</a>
              <a href="#" className="hover:text-white transition-colors flex items-center gap-2"><Mail size={12} /> Email</a>
              <a href="#" className="hover:text-white transition-colors flex items-center gap-2"><Github size={12} /> GitHub</a>
            </div>
            <div className="mt-2">
              <p className="text-white">Available January 2026</p>
              <p className="text-gray-500">Book 30-Min Discovery Call</p>
            </div>
            <button className="group flex items-center gap-2 text-[10px] border border-white/20 px-4 py-2 rounded hover:bg-white hover:text-black transition-all w-fit mt-2">
              SCHEDULE <Calendar size={10} />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area - Featured Project */}
      <div className="flex-1 relative flex flex-col justify-center items-center z-10 py-10 px-4 md:px-0">
        <motion.div 
          key={activeProject.id}
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative w-full max-w-5xl aspect-[16/9] md:aspect-[2/1] rounded-2xl overflow-hidden shadow-2xl border border-white/10 group"
        >
          {/* Background Image */}
          <div className="absolute inset-0">
            <img 
              src={activeProject.image} 
              alt={activeProject.title} 
              className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/10" />
          </div>

          {/* Content Overlay */}
          <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-between">
            {/* Header inside card */}
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-2 text-white/80 backdrop-blur-md bg-white/5 px-3 py-1 rounded-full border border-white/10">
                <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
                <span className="text-xs font-medium tracking-wide uppercase">{activeProject.title.split(' ')[0]}</span>
              </div>
              <div className="hidden md:flex gap-6 text-[10px] uppercase tracking-widest font-medium text-white/70">
                {activeProject.tags.map((tag, i) => (
                  <span key={i} className="hover:text-white cursor-pointer transition-colors">{tag}</span>
                ))}
              </div>
            </div>

            {/* Main Title */}
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-light text-white leading-tight tracking-tight">
                {activeProject.title}
              </h2>
            </div>

            {/* Footer inside card */}
            <div className="flex flex-col md:flex-row justify-between items-end gap-6">
              <p className="text-white/70 text-sm md:max-w-md font-light leading-relaxed">
                {activeProject.description}
              </p>
              <button id="discover-btn" className="bg-black/30 hover:bg-white hover:text-black backdrop-blur-md border border-white/20 text-white px-6 py-3 rounded-full text-xs font-medium tracking-wider transition-all flex items-center gap-3 group/btn active:scale-95">
                DISCOVER PROJECT
                <span className="bg-white/20 group-hover/btn:bg-black/10 rounded-full p-1">
                   <ArrowUpRight size={12} />
                </span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Side decoration text - mimicking the 'England, near the home of Robin Hood' text in screenshot */}
      <div className="absolute right-10 top-1/2 -translate-y-1/2 hidden xl:block max-w-[200px] text-right pointer-events-none">
        <p className="text-2xl text-white font-light leading-tight">
          England, near the home of Robin Hood.
        </p>
      </div>
      
      {/* Bottom Right Action Hint */}
      <div className="absolute bottom-10 right-10 hidden md:flex flex-col items-end text-[10px] text-gray-500 z-20">
        <div className="flex items-center gap-2 hover:text-white cursor-pointer transition-colors mb-1 group">
           <span>VIEW SITE</span>
           <ArrowUpRight size={10} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </div>
        <div className="flex items-center gap-2">
          <span>RETURN KEY</span>
          <span className="border border-gray-700 px-1 rounded text-[8px]">[ENTER]</span>
        </div>
      </div>

      </div>

      {/* Bottom Carousel Navigation */}
      <div className="w-full pb-8 px-6 overflow-hidden z-20">
        <div className="flex items-center gap-4 mb-4 px-2">
          <span className="text-[10px] uppercase tracking-widest text-gray-500">Scroll</span>
          <div className="h-[1px] w-12 bg-gray-700"></div>
        </div>
        
        <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x">
          {projects.map((project) => (
            <div 
              key={project.id}
              onClick={() => setActiveProject(project)}
              className={`
                relative flex-shrink-0 w-[280px] aspect-[16/10] rounded-lg overflow-hidden cursor-pointer transition-all duration-300 snap-start border
                ${activeProject.id === project.id ? 'border-white/50 opacity-100 ring-1 ring-white/20' : 'border-white/5 opacity-50 hover:opacity-80'}
              `}
            >
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 hover:bg-black/20 transition-colors p-4 flex flex-col justify-end">
                <h4 className="text-white font-light text-lg leading-tight">{project.title}</h4>
                <p className="text-white/50 text-[10px] uppercase tracking-wider mt-1">{project.year}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PortfolioHero;
