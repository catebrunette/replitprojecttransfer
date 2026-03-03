import { motion } from "framer-motion";
import spotifyCampaign from "@/assets/images/spotify-campaign.png";
import muttvilleCampaign from "@/assets/images/muttville-campaign.png";
import knivesOutPoster from "@assets/knives-out-poster.jpg";
import janeGoodallIcons from "@assets/jane-goodall-icons.jpg";

const advertisingProjects = [
  {
    id: 1,
    title: "Spotify - New Vibe",
    category: "Billboard Campaign",
    description: "An interactive QR billboard campaign aimed at Gen Z, allowing people to share and discover new music from strangers on the street. Designed to increase app interaction and Spotify Premium signups.",
    image: spotifyCampaign,
    year: "2024",
    slides: Array.from({ length: 10 }, (_, i) => `/decks/spotify/slide-${String(i + 1).padStart(2, '0')}.png`)
  },
  {
    id: 2,
    title: "Muttville Senior Dog Rescue",
    category: "AR Interactive Campaign",
    description: "An AR billboard placed in SF's Mission District using sensors to allow passersby to 'interact' with virtual senior dogs. The campaign aims to break age bias and drive adoption traffic.",
    image: muttvilleCampaign,
    year: "2024",
    slides: Array.from({ length: 13 }, (_, i) => `/decks/muttville/slide-${String(i + 1).padStart(2, '0')}.png`)
  },
  {
    id: 3,
    title: "Haight Ashbury Food Program X Butter & Crumble",
    category: "Partnership Campaign",
    description: "A pop-up collaboration campaign where the community pays for a Butter & Crumble box using pantry items. By transforming brand scarcity into a community-driven incentive system, we aimed to address the food shortages the Haight Ashbury Food Program faces.",
    image: null,
    year: "2025",
    slides: Array.from({ length: 12 }, (_, i) => `/decks/hafp/slide-${String(i).padStart(2, '0')}.png`)
  }
];

const designProjects = [
  {
    id: 4,
    title: "Knives Out",
    category: "Movie Poster",
    description: "My own take on a movie poster for the movie \"Knives Out\", using Adobe Illustrator.",
    image: knivesOutPoster,
    year: "2025",
    slides: []
  },
  {
    id: 5,
    title: "Jane Goodall Activism Icons",
    category: "Iconography / Vector Design",
    description: "An activism project on Jane Goodall where I had to create three icons based on her activism using Adobe Illustrator. The first icon is based on \"The Jane Goodall Institute\", the second on her program \"Roots and Shoots\", and the third on her book \"In the Shadow of Man\".",
    image: janeGoodallIcons,
    year: "2025",
    slides: []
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
        <h1 className="font-serif text-5xl md:text-7xl font-bold tracking-tighter text-[#5E1914]">SELECTED WORKS</h1>
        <p className="font-sans text-secondary mt-6 max-w-xl text-lg font-light">
          A collection of my recent advertising and design projects.
        </p>
      </motion.div>

      <div className="mb-24">
        <h2 className="font-serif text-3xl md:text-4xl font-bold mb-12 border-b border-border pb-4 text-[#5E1914]">ADVERTISING</h2>
        <div className="flex flex-col gap-32 lg:gap-40">
          {advertisingProjects.map((project, index) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="group flex flex-col"
            >
              <div className="flex flex-col items-start w-full justify-center mb-12">
                <div className="flex flex-col items-start w-full">
                  <span className="font-sans text-sm font-light text-muted-foreground mb-4">{project.year}</span>
                  <h3 className="font-serif text-4xl lg:text-5xl font-bold group-hover:text-primary transition-colors tracking-tight leading-none">{project.title}</h3>
                  <p className="font-sans text-sm text-secondary tracking-[0.2em] uppercase mt-6 border-b border-border pb-4 w-full">{project.category}</p>
                </div>
                <p className="font-sans text-lg text-secondary font-light mt-8 leading-relaxed">
                  {project.description}
                </p>
              </div>
              
              {project.slides && project.slides.length > 0 && (
                <div className="mt-8 w-full border border-border/50 bg-background/50 p-6 md:p-10 rounded-2xl shadow-sm">
                  <div className="flex items-center gap-3 mb-8">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                      <line x1="3" y1="9" x2="21" y2="9"></line>
                      <line x1="9" y1="21" x2="9" y2="9"></line>
                    </svg>
                    <h4 className="font-sans text-sm uppercase tracking-widest text-foreground font-medium">Presentation Deck</h4>
                  </div>
                  
                  <div className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory hide-scrollbar items-center">
                    {project.slides.map((slide, slideIndex) => (
                      <div key={slideIndex} className="h-[400px] md:h-[500px] lg:h-[600px] snap-center shrink-0 flex items-center justify-center">
                        <img 
                          src={slide} 
                          alt={`Slide ${slideIndex + 1} of ${project.title}`}
                          className="h-full w-auto max-w-[85vw] rounded-lg shadow-md border border-border object-contain bg-white"
                          loading="lazy"
                        />
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-center mt-2">
                    <p className="font-sans text-xs text-muted-foreground uppercase tracking-widest">Swipe to view more slides</p>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="font-serif text-3xl md:text-4xl font-bold mb-12 border-b border-border pb-4 text-[#5E1914]">DESIGN</h2>
        <div className="flex flex-col gap-32 lg:gap-40">
          {designProjects.map((project, index) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="group flex flex-col"
            >
              <div className="flex flex-col items-start w-full justify-center mb-12">
                <div className="flex flex-col items-start w-full">
                  <span className="font-sans text-sm font-light text-muted-foreground mb-4">{project.year}</span>
                  <h3 className="font-serif text-4xl lg:text-5xl font-bold group-hover:text-primary transition-colors tracking-tight leading-none">{project.title}</h3>
                  <p className="font-sans text-sm text-secondary tracking-[0.2em] uppercase mt-6 border-b border-border pb-4 w-full">{project.category}</p>
                </div>
                <p className="font-sans text-lg text-secondary font-light mt-8 leading-relaxed">
                  {project.description}
                </p>
              </div>
              
              {project.image ? (
                <div className="w-full flex justify-center bg-muted/50 border border-border/50 rounded-2xl overflow-hidden p-6 md:p-12">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="max-h-[80vh] w-auto object-contain shadow-2xl rounded-sm"
                  />
                </div>
              ) : (
                <div className="w-full aspect-video bg-muted border border-border/50 rounded-2xl flex items-center justify-center overflow-hidden relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-sans text-sm text-muted-foreground tracking-widest uppercase">Images Coming Soon</span>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}