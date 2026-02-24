import { motion } from "framer-motion";

export default function Art() {
  const artworks = [
    { id: 1, title: "Abstract Study 01", aspect: "aspect-square" },
    { id: 2, title: "Figure Drawing", aspect: "aspect-[3/4]" },
    { id: 3, title: "Color Theory", aspect: "aspect-[4/3]" },
    { id: 4, title: "Digital Portrait", aspect: "aspect-[4/5]" },
    { id: 5, title: "Landscape Sktech", aspect: "aspect-video" },
    { id: 6, title: "Typography Poster", aspect: "aspect-square" },
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-12 max-w-[1400px] mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="mb-20"
      >
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-foreground mb-6">
          Artwork
        </h1>
        <p className="font-sans text-xl text-secondary max-w-2xl font-light">
          A collection of personal explorations, sketches, and visual experiments in different mediums.
        </p>
      </motion.div>

      <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
        {artworks.map((art, index) => (
          <motion.div 
            key={art.id}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className={`w-full relative group cursor-pointer overflow-hidden bg-muted break-inside-avoid ${art.aspect}`}
          >
            {/* Placeholder container */}
            <div className="absolute inset-0 bg-[#1a1110] flex flex-col items-center justify-center transition-transform duration-700 group-hover:scale-105">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white/30 mb-4 transition-transform duration-500 group-hover:scale-110 group-hover:text-white/50">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <p className="text-white/40 font-sans text-xs tracking-widest uppercase text-center px-4 transition-opacity duration-300 group-hover:text-white/60">
                Upload Art
              </p>
            </div>
            
            {/* Overlay with title on hover */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center pointer-events-none">
              <p className="text-white font-serif text-2xl tracking-wide font-medium transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                {art.title}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}