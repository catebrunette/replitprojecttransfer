import { motion } from "framer-motion";
import spotifyCampaign from "@/assets/images/spotify-campaign.png";
import muttvilleCampaign from "@/assets/images/muttville-campaign.png";
import work3 from "@/assets/images/work3.png";

import spotifyPdf from "@assets/Spotify__New_Vibe__1771880448737.pdf";
import muttvillePdf from "@assets/Muttville_Non-Profit_Ad_Presentation_(1)_1771880451395.pdf";

const projects = [
  {
    id: 1,
    title: "Spotify - New Vibe",
    category: "Billboard Campaign",
    description: "An interactive QR billboard campaign aimed at Gen Z, allowing people to share and discover new music from strangers on the street. Designed to increase app interaction and Spotify Premium signups.",
    image: spotifyCampaign,
    year: "2024",
    pdf: spotifyPdf
  },
  {
    id: 2,
    title: "Muttville Senior Dog Rescue",
    category: "AR Interactive Campaign",
    description: "An AR billboard placed in SF's Mission District using sensors to allow passersby to 'interact' with virtual senior dogs. The campaign aims to break age bias and drive adoption traffic.",
    image: muttvilleCampaign,
    year: "2024",
    pdf: muttvillePdf
  },
  {
    id: 3,
    title: "Flow App",
    category: "UI/UX Design",
    description: "A conceptual mobile application focused on seamless user experience and modern interface design patterns.",
    image: work3,
    year: "2024"
  }
];

export default function Work() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-16 md:mb-24"
      >
        <h1 className="font-serif text-5xl md:text-7xl font-bold tracking-tighter">SELECTED WORKS</h1>
        <p className="font-sans text-secondary mt-6 max-w-xl text-lg font-light">
          A curated collection of my recent projects exploring the intersection of advertising strategy, visual design, and interactive experiences.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-x-24 lg:gap-y-32">
        {projects.map((project, index) => (
          <motion.div 
            key={project.id}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            className={`group flex flex-col ${index % 2 !== 0 ? 'lg:mt-32' : ''}`}
          >
            <div className="relative aspect-[4/3] sm:aspect-square md:aspect-[3/4] overflow-hidden bg-muted mb-6">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-500" />
            </div>
            
            <div className="flex flex-col items-start w-full">
              <div className="flex justify-between items-start w-full">
                <div>
                  <h3 className="font-serif text-2xl font-bold group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="font-sans text-xs text-secondary tracking-[0.2em] uppercase mt-2">{project.category}</p>
                </div>
                <span className="font-sans text-sm font-light text-muted-foreground">{project.year}</span>
              </div>
              <p className="font-sans text-sm text-secondary font-light mt-4 leading-relaxed">
                {project.description}
              </p>
              
              {project.pdf && (
                <div className="mt-8 w-full border border-border/50 bg-background/50 p-3 rounded-xl shadow-sm">
                  <div className="flex items-center gap-2 mb-3 ml-1">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                      <polyline points="14 2 14 8 20 8"></polyline>
                      <line x1="16" y1="13" x2="8" y2="13"></line>
                      <line x1="16" y1="17" x2="8" y2="17"></line>
                      <polyline points="10 9 9 9 8 9"></polyline>
                    </svg>
                    <h4 className="font-sans text-xs uppercase tracking-widest text-foreground font-medium">Presentation Deck</h4>
                  </div>
                  <iframe 
                    src={`${project.pdf}#toolbar=0`} 
                    className="w-full aspect-[4/3] rounded bg-muted"
                    title={`${project.title} Presentation`}
                  />
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}