import { motion } from "framer-motion";
import spotifyCampaign from "@/assets/images/spotify-campaign.png";
import muttvilleCampaign from "@/assets/images/muttville-campaign.png";
import work3 from "@/assets/images/work3.png";

const projects = [
  {
    id: 1,
    title: "Spotify - New Vibe",
    category: "Billboard Campaign",
    description: "An interactive QR billboard campaign aimed at Gen Z, allowing people to share and discover new music from strangers on the street. Designed to increase app interaction and Spotify Premium signups.",
    image: spotifyCampaign,
    year: "2024"
  },
  {
    id: 2,
    title: "Muttville Senior Dog Rescue",
    category: "AR Interactive Campaign",
    description: "An AR billboard placed in SF's Mission District using sensors to allow passersby to 'interact' with virtual senior dogs. The campaign aims to break age bias and drive adoption traffic.",
    image: muttvilleCampaign,
    year: "2024"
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-x-24 md:gap-y-32">
        {projects.map((project, index) => (
          <motion.div 
            key={project.id}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            className={`group flex flex-col ${index % 2 !== 0 ? 'md:mt-32' : ''}`}
          >
            <div className="relative aspect-[4/3] sm:aspect-square md:aspect-[3/4] overflow-hidden bg-muted mb-6">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-500" />
            </div>
            
            <div className="flex flex-col items-start">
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
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}